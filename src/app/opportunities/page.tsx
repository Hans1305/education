
'use client';

import { useEffect, useState } from 'react';
import { opportunities as staticOpportunities, type Opportunity } from '@/lib/data';
import { OpportunityCard } from '@/components/opportunities/OpportunityCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchOpportunities() {
      try {
        // In a real app, you'd fetch from your API
        // For now, we simulate a fetch
        // const res = await fetch('/api/opportunities');
        // const data = await res.json();
        // setOpportunities(data);
        setOpportunities(staticOpportunities); // Using static data for now
      } catch (error) {
        console.error("Failed to fetch opportunities", error);
        // Handle error state
      } finally {
        setIsLoading(false);
      }
    }
    fetchOpportunities();
  }, []);

  const featuredOpportunities = opportunities.filter((opp) => opp.featured);
  const otherOpportunities = opportunities.filter((opp) => !opp.featured);

  return (
    <div className="bg-background">
      <section className="bg-card border-b py-12">
        <div className="container text-center">
          <h1 className="text-4xl font-as-header font-bold md:text-5xl text-foreground">
            Find Your Next Opportunity
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explore jobs, learnerships, and bursaries to advance your artisan career.
          </p>
          <div className="mt-8 mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-4 gap-2 items-center rounded-as-button bg-background p-2 border">
             <div className="md:col-span-2">
                <Input
                    type="search"
                    placeholder="Search by title, skill, or organization..."
                    className="w-full border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                />
             </div>
             <Select>
                <SelectTrigger className="border-0 bg-transparent focus:ring-0 focus:ring-offset-0">
                    <SelectValue placeholder="Filter by Type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="job">Jobs</SelectItem>
                    <SelectItem value="learnership">Learnerships</SelectItem>
                    <SelectItem value="internship">Internships</SelectItem>
                    <SelectItem value="bursary">Bursaries</SelectItem>
                    <SelectItem value="tender">Tenders</SelectItem>
                </SelectContent>
            </Select>
            <Button type="submit" className="w-full md:w-auto">
                <Search className="h-5 w-5 mr-2" />
                Search
            </Button>
          </div>
        </div>
      </section>

      <main className="container py-12 md:py-16">
        {isLoading ? (
          <OpportunitySkeleton />
        ) : (
          <>
            {featuredOpportunities.length > 0 && (
              <section className="mb-16">
                <h2 className="text-3xl font-as-header font-bold mb-6 text-primary">
                  Featured Opportunities
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {featuredOpportunities.map((opp) => (
                    <OpportunityCard key={opp.id} opportunity={opp} isFeatured />
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="text-3xl font-as-header font-bold mb-8">
                All Opportunities
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {otherOpportunities.map((opp) => (
                  <OpportunityCard key={opp.id} opportunity={opp} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}


function OpportunitySkeleton() {
  return (
    <>
      <section className="mb-16">
        <h2 className="text-3xl font-as-header font-bold mb-6 text-primary">
          Featured Opportunities
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[...Array(2)].map((_, i) => (
            <Skeleton key={i} className="h-[250px] w-full rounded-as-card" />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-3xl font-as-header font-bold mb-8">
          All Opportunities
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-[250px] w-full rounded-as-card" />
          ))}
        </div>
      </section>
    </>
  )
}
