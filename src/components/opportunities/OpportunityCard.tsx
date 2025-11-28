
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin, Users, ExternalLink, Bookmark, BookmarkCheck, Briefcase, GraduationCap } from 'lucide-react';
import { format } from 'date-fns';
import { Opportunity } from '@/lib/opportunities-data';
import { cn } from '@/lib/utils';
import { useSession } from 'next-auth/react';

const typeInfo = {
    job: { icon: Briefcase, label: 'Job', color: 'bg-blue-500' },
    learnership: { icon: GraduationCap, label: 'Learnership', color: 'bg-green-500' },
    internship: { icon: Briefcase, label: 'Internship', color: 'bg-purple-500' },
    bursary: { icon: GraduationCap, label: 'Bursary', color: 'bg-yellow-500' },
    tender: { icon: Briefcase, label: 'Tender', color: 'bg-red-500' },
};

interface OpportunityCardProps {
  opportunity: Opportunity;
  isFeatured?: boolean;
}

export function OpportunityCard({ opportunity, isFeatured = false }: OpportunityCardProps) {
  const { data: session } = useSession();
  const [isSaved, setIsSaved] = useState(opportunity.isSaved);
  const [isApplying, setIsApplying] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
    const timeLeft = Math.ceil(
      (new Date(opportunity.closing_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    setDaysLeft(timeLeft);
  }, [opportunity.closing_date]);

  const { icon: TypeIcon } = typeInfo[opportunity.type];

  const handleSave = async () => {
    // Mock saving logic
    setIsSaved(!isSaved);
  };
  
  if (!isMounted) {
    // Render nothing or a placeholder on the server and initial client render
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className={cn(
        'relative flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-as-subtle hover:-translate-y-1 rounded-as-card bg-card',
        isFeatured ? 'border-primary border-2' : ''
      )}>
        <div className="absolute inset-x-0 top-0 h-1 bg-as-gradient" />
        
        {isFeatured && (
          <Badge className="absolute right-4 top-4 z-10 bg-primary text-primary-foreground">
            Featured
          </Badge>
        )}

        <CardHeader>
          <div className="flex items-start justify-between">
            <Badge variant="secondary" className={cn("capitalize", typeInfo[opportunity.type].color)}>
                <TypeIcon className="h-3 w-3 mr-1.5" />
                {opportunity.type}
            </Badge>
            <button
              onClick={handleSave}
              className="rounded-lg p-2 transition-colors hover:bg-primary/10"
              aria-label={isSaved ? 'Remove from saved' : 'Save opportunity'}
            >
              {isSaved ? (
                <BookmarkCheck className="h-5 w-5 text-primary" />
              ) : (
                <Bookmark className="h-5 w-5 text-foreground" />
              )}
            </button>
          </div>
          <CardTitle className="mt-3 text-xl font-as-header font-bold text-foreground">
            {opportunity.title}
          </CardTitle>
          <p className="text-sm font-medium text-muted-foreground">{opportunity.organization}</p>
        </CardHeader>

        <CardContent className="flex-grow">
          <div className="space-y-3">
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="mr-2 h-4 w-4 text-primary" />
              {opportunity.location || 'South Africa'}
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="mr-2 h-4 w-4 text-secondary" />
              Closes: {format(new Date(opportunity.closing_date), 'dd MMM yyyy')}
              {daysLeft !== null && daysLeft > 0 && daysLeft <= 7 && (
                <span className="ml-2 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
                  {daysLeft} days left!
                </span>
              )}
            </div>
            {opportunity.nqf_level && (
              <div className="flex items-center text-sm text-muted-foreground">
                <Users className="mr-2 h-4 w-4 text-primary" />
                NQF Level {opportunity.nqf_level}
              </div>
            )}
            {opportunity.required_skills && opportunity.required_skills.length > 0 && (
              <div className="pt-2">
                <p className="mb-1 text-xs font-semibold text-foreground">Required Skills:</p>
                <div className="flex flex-wrap gap-1">
                  {opportunity.required_skills.slice(0, 3).map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="border-primary text-xs text-foreground"
                    >
                      {skill}
                    </Badge>
                  ))}
                  {opportunity.required_skills.length > 3 && (
                    <Badge variant="secondary">
                      +{opportunity.required_skills.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex gap-2 pt-4 border-t">
          <Button
            variant="default"
            className="flex-1"
            onClick={() => {
                window.location.href = `/opportunities/${opportunity.id}`;
            }}
          >
            View Details
          </Button>
          {opportunity.applicationStatus ? (
            <Badge variant="secondary">
              {opportunity.applicationStatus}
            </Badge>
          ) : (
            <Button
              onClick={() => setIsApplying(true)}
              variant="outline"
              className="flex-1"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Apply Now
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
