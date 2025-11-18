import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import React from 'react';

interface SAQABadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  nqfLevel: number;
  creditsEarned: number;
}

export function SAQABadge({
  nqfLevel,
  creditsEarned,
  className,
  ...props
}: SAQABadgeProps) {
  return (
    <div className={cn('flex items-center gap-2', className)} {...props}>
      <Badge variant="rpl">NQF Level {nqfLevel}</Badge>
      <span className="text-sm font-medium text-muted-foreground">
        {creditsEarned} Credits
      </span>
    </div>
  );
}
