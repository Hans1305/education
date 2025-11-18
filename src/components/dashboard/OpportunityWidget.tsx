'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, Briefcase, GraduationCap, FileText } from 'lucide-react';
import { Opportunity } from '@/lib/data';
import { Skeleton } from '../ui/skeleton';

interface OpportunityWidgetProps {
  userId: string;
  userSkills?: string[];
}

export default function OpportunityWidget({ userId, userSkills = [] }: OpportunityWidgetProps) {
  const [matches, setMatches] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, [userId]);

  const fetchMatches = async () => {
    try {
      const response = await fetch(
        `/api/opportunities?skills=${userSkills.join(',')}&limit=3`
      );
      const data = await response.json();
      // In a real app, the API would return filtered results. Here we slice for demo.
      setMatches(data.slice(0, 3)); 
    } catch (error) {
      console.error('Failed to fetch matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const icons: { [key: string]: React.ElementType } = {
    job: Briefcase,
    bursary: GraduationCap,
    internship: FileText,
    learnership: TrendingUp,
    tender: FileText,
  };

  return (
    <Card className="shadow-as-subtle rounded-as-card border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground font-as-header">
          <div className="rounded-lg bg-primary/20 p-2">
            <Briefcase className="h-5 w-5 text-primary" />
          </div>
          Matched Opportunities
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : matches.length > 0 ? (
          <div className="space-y-3">
            {matches.map((opp) => {
              const Icon = icons[opp.type] || Briefcase;
              return (
                <div
                  key={opp.id}
                  className="flex items-center justify-between rounded-lg border-2 border-primary/30 p-3 transition-all hover:border-primary bg-background"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-md bg-primary/10 p-2">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground font-as-body">{opp.title}</p>
                      <p className="text-sm text-muted-foreground font-as-body">{opp.organization}</p>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        92% Match
                      </Badge>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="rounded-as-button"
                    asChild
                  >
                    <a href={`/opportunities/${opp.id}`}>View</a>
                  </Button>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-muted-foreground font-as-body">
            No matches yet. Complete more courses to get personalized opportunities!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
