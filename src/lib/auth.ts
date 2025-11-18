import { nextAuthOptions } from '@/lib/next-auth-options';
import { getServerSession as getNextAuthServerSession } from 'next-auth/next';

export async function getServerSession() {
  const session = await getNextAuthServerSession(nextAuthOptions);
  return session;
}
