import { nextAuthOptions } from '@/lib/next-auth-options';
import { getServerSession as getNextAuthServerSession } from 'next-auth';

export async function getServerSession() {
  const session = await getNextAuthServerSession(nextAuthOptions);
  return session;
}
