'use client';

import { useQuery } from '@tanstack/react-query';
import { CourseCard } from '@/components/ui/course-card';
import { Button } from '@/components/ui/button';
import { ProgressOverview } from './ProgressOverview';
import { SAQABadge } from '../qualifications/SAQABadge';
import { DashboardSkeleton } from './DashboardSkeleton';
import { api } from '@/lib/api';

/**
 * Personalized SkillMill™ Dashboard
 * Afro-centric design with NQF progression tracking
 */

export function SkillDashboard() {
  // Mock data for demonstration until API is connected
  const enrolledCourses: any[] = [
    {
      id: '1',
      title: 'Solar Panel Installation',
      discipline: { name: 'Solar' },
      nqfLevel: 4,
      seta: 'EWSETA',
      credits: 30,
      progress: 75,
      saqaId: '601/0123/4',
      rplEligible: true,
    },
    {
      id: '2',
      title: 'Advanced Arc Welding',
      discipline: { name: 'Welding' },
      nqfLevel: 5,
      seta: 'MERSETA',
      credits: 45,
      progress: 40,
      saqaId: '601/0456/7',
      rplEligible: false,
    },
  ];
  const isLoading = false;

  // const { data: enrolledCourses, isLoading } = useQuery({
  //   queryKey: ['enrolled-courses'],
  //   queryFn: () => api.get('/enrollments?status=active'),
  // });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header with NQF Level */}
      <header className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-as-header font-black text-as-charcoal">
              Your Skills Journey
            </h1>
            <SAQABadge 
              nqfLevel={4} 
              creditsEarned={120}
              className="mt-2"
            />
          </div>
          <Button 
            variant="default"
            onClick={() => {
              // In a real app, this would use Next.js router
              // window.location.href = '/qualifications/gap-analysis'
            }}
          >
            Gap Analysis
          </Button>
        </div>
      </header>

      {/* Progress Overview - Visual NQF ladder */}
      <section className="mb-12">
        <ProgressOverview 
          currentLevel={4}
          targetLevel={6}
          creditsProgress={120}
          totalCreditsNeeded={360}
        />
      </section>

      {/* Active Learning Paths */}
      <section className="mb-12">
        <h2 className="text-2xl font-as-header font-bold mb-6">
          Your Active Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses?.map((course: any) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.title}
              discipline={course.discipline.name}
              nqfLevel={course.nqfLevel}
              seta={course.seta}
              credits={course.credits}
              progress={course.progress}
              saqaId={course.saqaId}
              isRplEligible={course.isRplEligible}
              onEnroll={() => {}}
              onContinue={() => {
                // In a real app, this would use Next.js router
                // window.location.href = `/learn/${course.id}`
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
