import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, Calendar, GraduationCap, MapPin, Star } from 'lucide-react';
import type { Opportunity } from '@/lib/data';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface OpportunityCardProps {
  opportunity: Opportunity;
  isFeatured?: boolean;
}

const typeInfo = {
    job: { icon: Briefcase, label: 'Job', color: 'bg-blue-500' },
    learnership: { icon: GraduationCap, label: 'Learnership', color: 'bg-green-500' },
    internship: { icon: Briefcase, label: 'Internship', color: 'bg-purple-500' },
    bursary: { icon: GraduationCap, label: 'Bursary', color: 'bg-yellow-500' },
    tender: { icon: Briefcase, label: 'Tender', color: 'bg-red-500' },
}

export function OpportunityCard({ opportunity, isFeatured = false }: OpportunityCardProps) {
  const { icon: TypeIcon } = typeInfo[opportunity.type];

  const closingDate = new Date(opportunity.closing_date);
  const closingDateLabel = `Closes in ${formatDistanceToNow(closingDate, { addSuffix: true })}`;

  return (
    <Card
      className={cn(
        'flex flex-col transition-all duration-300 hover:shadow-as-subtle hover:-translate-y-1 rounded-as-card bg-card',
        isFeatured ? 'border-primary border-2' : ''
      )}
    >
      <CardHeader className="pb-4">
         {isFeatured && (
          <div className="flex items-center gap-2 text-sm font-bold text-primary mb-2">
            <Star className="h-4 w-4" />
            <span>Featured</span>
          </div>
        )}
        <CardTitle className="text-xl font-bold font-as-header text-foreground">
          {opportunity.title}
        </CardTitle>
        <CardDescription className="font-semibold text-primary">
          {opportunity.organization}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <p className="text-muted-foreground text-sm line-clamp-3">
          {opportunity.description}
        </p>
        <div className="flex flex-wrap gap-2 items-center text-sm">
            <Badge variant="secondary" className={cn("capitalize", typeInfo[opportunity.type].color)}>
                <TypeIcon className="h-3 w-3 mr-1.5" />
                {opportunity.type}
            </Badge>
            {opportunity.nqf_level && (
                <Badge variant="outline">NQF Level {opportunity.nqf_level}</Badge>
            )}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4 pt-4 border-t">
        <div className="w-full flex justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{opportunity.location}</span>
            </div>
             <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{closingDateLabel}</span>
            </div>
        </div>
        <div className="w-full flex gap-2">
            <Button className="flex-1" variant="default">View Details</Button>
            <Button className="flex-1" variant="outline">Save</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
