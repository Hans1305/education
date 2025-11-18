
import { AuthOptions } from 'next-auth';
import Auth0Provider from 'next-auth/providers/auth0';
import { db } from '@/lib/db';
import { syncSAQARecord } from '@/lib/saqa-integration';
import { initializeLearnerWallet } from '@/lib/wallet';


export const nextAuthOptions: AuthOptions = {
  providers: [
    Auth0Provider({
      clientId: process.env.AUTH0_CLIENT_ID || '',
      clientSecret: process.env.AUTH0_CLIENT_SECRET || '',
      issuer: process.env.AUTH0_ISSUER,
      authorization: {
        params: {
          scope: 'openid profile email read:saqa_records write:rpl_portfolio',
          ...(process.env.AUTH0_ORGANIZATION && { organization: process.env.AUTH0_ORGANIZATION })
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user, account, profile }) {
      if (account) {
        token.accessToken = account.access_token;
      }
       if (profile) {
        token.picture = profile.picture;
      }
      if (user) {
        token.role = 'learner'; 
      }
      
      // Post-authentication hook logic
      if (user && user.email && user.sub) {
        const dbUser = await db.users.upsert({
          where: { auth0_id: user.sub },
          update: {
            last_login: new Date(),
          },
          create: {
            auth0_id: user.sub,
            email: user.email,
            first_name: user.given_name,
            last_name: user.family_name,
            sa_id_number: user.sa_id_number, // Assumes custom claim is set in Auth0
          },
        });

        // Sync with SAQA NLRD if SA ID provided
        if (dbUser.sa_id_number && !dbUser.home_affairs_verified) {
          try {
            await syncSAQARecord(dbUser.id, dbUser.sa_id_number);
            await db.users.update({
              where: { id: dbUser.id },
              data: { home_affairs_verified: true },
            });
          } catch (error) {
            console.error('SAQA sync failed:', error);
            // Decide if you want to block login or just log the error
          }
        }
        
        await initializeLearnerWallet(dbUser.id);
        
        token.dbUserId = dbUser.id;
      }


      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      if (session.user) {
        (session.user as any).role = token.role;
        (session.user as any).id = token.dbUserId;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/api/auth/signin',
  }
};


declare module 'next-auth' {
  interface User {
    sub?: string;
    given_name?: string;
    family_name?: string;
    sa_id_number?: string;
  }
}
