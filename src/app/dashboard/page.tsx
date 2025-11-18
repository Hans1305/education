import { SkillDashboard } from '@/components/dashboard/SkillDashboard';
import { getServerSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session?.user) {
    return redirect('/api/auth/signin');
  }

  return <SkillDashboard />;
}
