import { AuthOptions } from 'next-auth';
import Auth0Provider from 'next-auth/providers/auth0';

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
    async jwt({ token, user, account }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      if (user) {
        // This is a simplified role mapping. In a real app, you might get this
        // from a custom claim on the Auth0 token.
        token.role = 'learner'; // default role
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      // It's not recommended to expose the full user object.
      // Only expose what's necessary for the client.
      if (session.user) {
        // The type for session.user might need to be augmented to include 'role'
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
