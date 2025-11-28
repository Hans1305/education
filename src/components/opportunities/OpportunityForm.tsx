'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Opportunity } from '@/lib/opportunities-data';
import { useToast } from '@/hooks/use-toast';

const opportunitySchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  type: z.enum(['job', 'bursary', 'internship', 'learnership', 'tender']),
  category: z.string().min(3, "Category is required."),
  description: z.string().min(20, "Description must be at least 20 characters."),
  location: z.string().optional(),
  closing_date: z.string(),
  organization: z.string().min(2, "Organization is required."),
  nqf_level: z.coerce.number().optional(),
  required_skills: z.string().optional(),
});

type OpportunityFormValues = z.infer<typeof opportunitySchema>;

interface OpportunityFormProps {
  opportunity: Opportunity | null;
  onSuccess: () => void;
}

export function OpportunityForm({ opportunity, onSuccess }: OpportunityFormProps) {
  const { toast } = useToast();
  const form = useForm<OpportunityFormValues>({
    resolver: zodResolver(opportunitySchema),
    defaultValues: {
      title: opportunity?.title || '',
      type: opportunity?.type || 'job',
      category: opportunity?.category || '',
      description: opportunity?.description || '',
      location: opportunity?.location || '',
      closing_date: opportunity?.closing_date ? new Date(opportunity.closing_date).toISOString().substring(0, 10) : '',
      organization: opportunity?.organization || '',
      nqf_level: opportunity?.nqf_level || undefined,
      required_skills: opportunity?.required_skills?.join(', ') || '',
    },
  });

  const onSubmit = async (data: OpportunityFormValues) => {
    // In a real app, you would make an API call here.
    console.log('Form submitted:', data);

    toast({
      title: opportunity ? 'Opportunity Updated' : 'Opportunity Created',
      description: `${data.title} has been saved successfully.`,
    });
    
    onSuccess();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Senior Plumber" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="organization"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Organization</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., PipeMasters Inc." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select opportunity type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="job">Job</SelectItem>
                    <SelectItem value="bursary">Bursary</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                    <SelectItem value="learnership">Learnership</SelectItem>
                    <SelectItem value="tender">Tender</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Construction" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Johannesburg, South Africa" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="closing_date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Closing Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="nqf_level"
            render={({ field }) => (
              <FormItem>
                <FormLabel>NQF Level</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 4" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10))} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="required_skills"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Required Skills (comma-separated)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Pipefitting, Drainage Systems" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="md:col-span-2">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Provide a detailed description of the opportunity..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit">
            {opportunity ? 'Save Changes' : 'Create Opportunity'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
