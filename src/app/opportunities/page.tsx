
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Bell } from 'lucide-react';
import { OpportunityCard } from '@/components/opportunities/OpportunityCard';
import { useSession } from 'next-auth/react';
import { Opportunity } from '@/lib/opportunities-data';
import { Skeleton } from '@/components/ui/skeleton';

export default function OpportunitiesPortal() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isSignedIn = !!session;

  useEffect(() => {
    fetchOpportunities();
  }, [searchParams]);

  const fetchOpportunities = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams(searchParams.toString());
      const response = await fetch(`/api/opportunities?${params.toString()}`);
      const data = await response.json();
      setOpportunities(data);
    } catch (error) {
      console.error('Failed to fetch opportunities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedType !== 'all') params.set('type', selectedType);
    // In a real app with Next.js App Router, you'd use router.push
    window.location.search = params.toString();
  };

  if (!isMounted) {
    return (
        <div className="min-h-screen bg-background">
             <div className="relative overflow-hidden bg-as-gradient py-16">
                 {/* Omitting motion components for skeleton */}
             </div>
             <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[...Array(6)].map((_, i) => (
                    <Skeleton key={i} className="h-80 w-full rounded-as-card" />
                    ))}
                </div>
             </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Brand Gradient */}
      <div className="relative overflow-hidden bg-as-gradient py-16">
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-4xl font-black font-as-header text-foreground md:text-5xl"
          >
            Opportunities Portal
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-2xl text-lg text-foreground/80"
          >
            Find jobs, bursaries, and tenders matched to your skills & qualifications
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 rounded-2xl border-2 border-foreground bg-card p-6 shadow-as-subtle"
        >
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-primary" />
              <Input
                placeholder="Search opportunities, skills, or organizations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="border-2 border-foreground pl-10 focus:border-primary focus:ring-primary"
              />
            </div>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full border-2 border-foreground md:w-48">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="job">Jobs</SelectItem>
                <SelectItem value="bursary">Bursaries</SelectItem>
                <SelectItem value="internship">Internships</SelectItem>
                <SelectItem value="learnership">Learnerships</SelectItem>
                <SelectItem value="tender">Tenders</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={handleSearch}
              className="bg-primary font-bold text-primary-foreground border-2 border-foreground hover:bg-secondary"
            >
              <Filter className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
          
          {isSignedIn && (
            <div className="mt-4 flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Get alerts for opportunities matching your skills
              </span>
              <Button variant="link" className="text-primary font-bold">
                Set Up Alerts
              </Button>
            </div>
          )}
        </motion.div>

        {/* Stats Dashboard */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: 'Active Jobs', value: '1,247', color: 'text-primary' },
            { label: 'Bursaries', value: '89', color: 'text-secondary' },
            { label: 'Learnerships', value: '156', color: 'text-foreground' },
            { label: 'Tenders', value: '203', color: 'text-muted-foreground' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="rounded-xl border-2 border-foreground bg-card p-6 text-center shadow-md"
            >
              <div className={`text-3xl font-black ${stat.color}`}>{stat.value}</div>
              <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="bg-card border-2 border-foreground p-1">
            {(['all', 'jobs', 'bursaries', 'internships', 'tenders'] as const).map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold"
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Opportunities Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
               <Skeleton key={i} className="h-80 w-full rounded-as-card" />
            ))}
          </div>
        ) : opportunities.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-primary bg-card p-12 text-center">
            <p className="text-lg text-foreground">No opportunities match your search criteria</p>
            <Button className="mt-4 bg-primary font-bold text-primary-foreground border-2 border-foreground">
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
