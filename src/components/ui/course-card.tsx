import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * Course Card Component - Afro-centric industrial aesthetic
 * Displays NQF alignment, SETA badge, and progress tracking
 * 
 * @param {string} nqfLevel - NQF Level 1-6
 * @param {string} seta - EWSETA, MERSETA, CETA, etc.
 */
export interface CourseCardProps {
  id: string;
  title: string;
  discipline:
    | 'Electrical'
    | 'Plumbing'
    | 'Solar'
    | 'HVAC'
    | 'General Maintenance'
    | 'Welding & Fabrication'
    | 'Automotive Mechanics'
    | 'Agricultural Equipment'
    | 'Construction & Masonry'
    | 'Water Treatment'
    | 'Telecommunications'
    | 'Carpentry & Joinery'
    | 'Hospitality Equipment'
    | 'General Maintenance';
  nqfLevel: number;
  seta: 'EWSETA' | 'MERSETA' | 'CETA' | 'FP&M SETA';
  credits: number;
  progress?: number; // 0-100
  saqaId?: string;
  isRplEligible?: boolean;
  onEnroll: () => void;
  onContinue: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  discipline,
  nqfLevel,
  seta,
  progress = 0,
  credits,
  saqaId,
  isRplEligible,
  onEnroll,
  onContinue,
}) => {
  const isInProgress = progress > 0 && progress < 100;
  const isCompleted = progress === 100;

  return (
    <Card className="w-full max-w-sm hover:shadow-as-subtle transition-shadow relative">
      {/* SETA Badge - Top Right */}
      <Badge 
        variant="seta" 
        className="absolute top-3 right-3 z-10"
        aria-label={`${seta} Accredited`}
      >
        {seta}
      </Badge>

      <CardHeader className="bg-as-gradient text-as-charcoal">
        <CardTitle className="text-lg font-bold">{title}</CardTitle>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-semibold">{discipline}</span>
          <span className="text-sm">• NQF Level {nqfLevel}</span>
          {isRplEligible && (
            <Badge variant="rpl" aria-label="RPL Eligible">
              RPL
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-4">
        {/* SAQA Qualification ID */}
        {saqaId && (
          <div className="mb-3 text-xs text-as-darkgray">
            SAQA ID: <span className="font-mono">{saqaId}</span>
          </div>
        )}

        {/* Progress Bar */}
        {progress > 0 && (
          <div className="mb-4">
            <Progress 
              value={progress} 
              className="h-2"
              indicatorClassName="bg-as-secondary"
            />
            <span className="text-xs text-as-darkgray mt-1 block">
              {progress}% Complete • {credits} Credits
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {isInProgress ? (
            <Button 
              size="sm" 
              onClick={onContinue}
              className="flex-1"
            >
              Continue Learning
            </Button>
          ) : isCompleted ? (
            <Button 
              variant="outline" 
              size="sm"
              className="flex-1"
              onClick={() => window.open(`/certificate/${id}`, '_blank')}
            >
              View Certificate
            </Button>
          ) : (
            <Button 
              size="sm" 
              onClick={onEnroll}
              className="flex-1"
            >
              Enroll Now
            </Button>
          )}
        </div>
      </CardContent>

      {/* 3px outer charcoal outline */}
      <div className="absolute inset-0 rounded-as-card border-as-outer border-as-charcoal pointer-events-none" />
    </Card>
  );
};
