import { cn } from '@/lib/utils';
import { CheckCircle } from 'lucide-react';

interface ProgressOverviewProps {
  currentLevel: number;
  targetLevel: number;
  creditsProgress: number;
  totalCreditsNeeded: number;
}

const NQFLevelPillar = ({
  level,
  isCompleted,
  isCurrent,
  isFuture,
}: {
  level: number;
  isCompleted: boolean;
  isCurrent: boolean;
  isFuture: boolean;
}) => {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div
        className={cn(
          'relative flex h-16 w-16 items-center justify-center rounded-full border-4',
          isCompleted ? 'border-secondary bg-secondary/20 text-secondary-foreground' : '',
          isCurrent ? 'border-primary bg-primary/20 text-primary-foreground' : '',
          isFuture ? 'border-border bg-muted' : ''
        )}
      >
        <span className="text-2xl font-bold font-as-header">{level}</span>
        {isCompleted && (
          <div className="absolute -top-2 -right-2 rounded-full bg-background">
            <CheckCircle className="h-6 w-6 text-secondary" />
          </div>
        )}
      </div>
      <span className="text-xs font-semibold text-muted-foreground">NQF {level}</span>
    </div>
  );
};

export function ProgressOverview({
  currentLevel,
  targetLevel,
  creditsProgress,
  totalCreditsNeeded,
}: ProgressOverviewProps) {
  const levels = Array.from({ length: 10 }, (_, i) => i + 1);
  const progressPercentage = (creditsProgress / totalCreditsNeeded) * 100;

  return (
    <div className="rounded-as-card border bg-card p-6 shadow-as-subtle">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-as-header font-bold text-foreground">
          NQF Progression Path
        </h3>
        <div className="text-right">
          <p className="font-bold text-primary">{creditsProgress} / {totalCreditsNeeded}</p>
          <p className="text-xs text-muted-foreground">Credits Earned</p>
        </div>
      </div>
      <div className="relative my-6 h-2 w-full rounded-full bg-muted">
        <div
          className="absolute h-2 rounded-full bg-gradient-to-r from-secondary to-primary"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      <div className="flex justify-between overflow-x-auto pt-2 pb-4 -mx-6 px-6">
        {levels.map((level) => (
          <div key={level} className="flex flex-1 items-center gap-2">
            <NQFLevelPillar
              level={level}
              isCompleted={level < currentLevel}
              isCurrent={level === currentLevel}
              isFuture={level > currentLevel}
            />
            {level < 10 && (
              <div className="w-full flex-1 border-t-2 border-dashed border-border" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
