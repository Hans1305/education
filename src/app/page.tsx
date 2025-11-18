import { Hero } from '@/components/sections/hero';
import { MobileApp } from '@/components/sections/mobile-app';
import { ServiceListing } from '@/components/sections/service-listing';
import { SkillRecommendation } from '@/components/sections/skill-recommendation';
import { SkillShowcase } from '@/components/sections/skill-showcase';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <Hero />
      <SkillShowcase />
      <ServiceListing />
      <SkillRecommendation />
      <MobileApp />
    </div>
  );
}
