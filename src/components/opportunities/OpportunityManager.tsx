'use client';

import { useState } from 'react';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { OpportunityForm } from './OpportunityForm';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { opportunities as mockOpportunities, Opportunity } from '@/lib/opportunities-data';


export function OpportunityManager() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Opportunity | null>(null);
  const [opportunities, setOpportunities] = useState<Opportunity[]>(mockOpportunities);

  const columns = [
    {
      accessorKey: 'title',
      header: 'Title',
      cell: ({ row }: { row: { original: Opportunity } }) => (
        <div>
          <div className="font-bold text-foreground">{row.original.title}</div>
          <div className="text-sm text-muted-foreground">{row.original.organization}</div>
        </div>
      ),
    },
    {
      accessorKey: 'type',
      header: 'Type',
      cell: ({ row }: { row: { original: Opportunity } }) => (
        <Badge variant="default" >
          {row.original.type}
        </Badge>
      ),
    },
    {
      accessorKey: 'closing_date',
      header: 'Closing Date',
      cell: ({ row }: { row: { original: Opportunity } }) => format(new Date(row.original.closing_date), 'dd MMM yyyy'),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }: { row: { original: Opportunity } }) => (
        <Badge
          variant={
            row.original.applicationStatus === 'active' // Assuming 'active' status is a property
              ? 'secondary'
              : 'destructive'
          }
        >
          {row.original.applicationStatus ?? 'draft'}
        </Badge>
      ),
    },
    {
      id: 'actions',
      cell: ({ row }: { row: { original: Opportunity } }) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setEditing(row.original);
              setShowForm(true);
            }}
          >
            Edit
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-foreground">
          Manage Opportunities
        </h1>
        <Button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
        >
          <Plus className="mr-2 h-5 w-5" />
          New Opportunity
        </Button>
      </div>

      <DataTable columns={columns} data={opportunities} />

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-foreground">
              {editing ? 'Edit Opportunity' : 'Create New Opportunity'}
            </DialogTitle>
          </DialogHeader>
          <OpportunityForm
            opportunity={editing}
            onSuccess={() => {
              setShowForm(false);
              setEditing(null);
              // Here you would refetch the data
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
