'use client';

import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState, useTransition } from 'react';
import { getArtisanRecommendations } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Sparkles, UserCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const FormSchema = z.object({
  projectRequirements: z
    .string()
    .min(20, { message: 'Please describe your project in at least 20 characters.' })
    .max(500, { message: 'Project description cannot exceed 500 characters.' }),
});

type FormValues = z.infer<typeof FormSchema>;

export function SkillRecommendation() {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      projectRequirements: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    startTransition(async () => {
      try {
        const result = await getArtisanRecommendations({
          projectRequirements: data.projectRequirements,
        });
        setRecommendations(result.artisanRecommendations);
        if (result.artisanRecommendations.length === 0) {
          toast({
            title: 'No specific recommendations found',
            description: "We couldn't find a specific match, but feel free to browse our featured artisans!",
          });
        }
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'An error occurred',
          description: 'Failed to get recommendations. Please try again later.',
        });
        console.error(error);
      }
    });
  };

  return (
    <section id="recommend" className="container py-16 md:py-24">
      <div className="text-center">
        <h2 className="text-3xl font-as-header font-bold md:text-4xl text-foreground">
          Need a Helping Hand?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg font-as-body">
          Describe your project, and our AI will suggest the perfect artisans from our network to bring your vision to life.
        </p>
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <Card className="rounded-as-card bg-card shadow-as-subtle">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-as-header text-foreground">
              <Sparkles className="h-6 w-6 text-primary" />
              <span>AI Recommendation Engine</span>
            </CardTitle>
            <CardDescription className="font-as-body text-muted-foreground">
              Tell us what you need. The more detail, the better the match.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="projectRequirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-as-header">Project Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'I need a custom-made beaded necklace for a wedding ceremony...' or 'Looking for a carpenter to build a rustic coffee table...'"
                          className="min-h-[150px] font-as-body rounded-as-card"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isPending} className="w-full rounded-as-button bg-primary hover:bg-secondary text-primary-foreground">
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Get Recommendations'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <Card className="flex flex-col rounded-as-card bg-card shadow-as-subtle">
          <CardHeader>
            <CardTitle className="font-as-header text-foreground">Suggested Artisans</CardTitle>
            <CardDescription className="font-as-body text-muted-foreground">
              Here are some artisans who might be a great fit for your project.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex items-center justify-center">
            {isPending ? (
              <div className="text-center text-muted-foreground">
                <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                <p className="mt-2 font-as-body">Finding matches...</p>
              </div>
            ) : recommendations.length > 0 ? (
              <ul className="w-full space-y-3">
                {recommendations.map((name, index) => (
                  <li key={index} className="flex items-center gap-3 rounded-as-card border bg-background p-3">
                    <UserCheck className="h-5 w-5 text-green-500" />
                    <span className="font-medium font-as-body">{name}</span>
                    <Button variant="outline" size="sm" className="ml-auto rounded-as-button border-foreground border-as-outer">
                      View
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center text-muted-foreground font-as-body">
                <p>Your artisan recommendations will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}