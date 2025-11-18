import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth';
import { HeroSection } from '@/components/landing/HeroSection';
import { SkillShowcase } from '@/components/sections/skill-showcase';
import { ServiceListing } from '@/components/sections/service-listing';
import { SkillRecommendation } from '@/components/sections/skill-recommendation';
import { MobileApp } from '@/components/sections/mobile-app';


/**
 * Home Page - Afro-centric industrial aesthetic
 * Displays personalized SkillMill™ dashboard for logged-in users
 * Shows marketing hero for anonymous users
 */

export default async function HomePage() {
  const session = await getServerSession();

  // TVET students and learners go directly to dashboard
  if (session?.user) {
    return redirect('/dashboard');
  }

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <HeroSection />
      <SkillShowcase />
      <ServiceListing />
      <SkillRecommendation />
      <MobileApp />
    </div>
  );
}
