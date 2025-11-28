
export interface Opportunity {
  id: string;
  title: string;
  type: 'job' | 'bursary' | 'internship' | 'learnership' | 'tender';
  category: string;
  organization: string;
  location: string;
  closing_date: string;
  description: string;
  nqf_level?: number;
  featured: boolean;
  required_skills: string[];
  isSaved?: boolean;
  applicationStatus?: string | null;
}

export const opportunities: Opportunity[] = [
  {
    id: 'opp-1',
    title: 'Junior Solar Panel Installer',
    type: 'job',
    category: 'Renewable Energy',
    organization: 'BrightFuture Solar',
    location: 'Johannesburg, South Africa',
    closing_date: '2024-09-15T23:59:59Z',
    description: 'Assist with the installation and maintenance of residential and commercial solar PV systems. A great opportunity to grow in the green energy sector.',
    nqf_level: 4,
    featured: true,
    required_skills: ['Solar PV', 'Electrical Safety', 'Hand Tools'],
    isSaved: false,
    applicationStatus: null,
  },
  {
    id: 'opp-2',
    title: 'Plumbing Learnership Program',
    type: 'learnership',
    category: 'Construction',
    organization: 'PipeMasters Inc.',
    location: 'Durban, South Africa',
    closing_date: '2024-08-30T23:59:59Z',
    description: 'A 12-month program combining theoretical knowledge with practical, on-site plumbing experience. Stipend included.',
    nqf_level: 2,
    featured: false,
    required_skills: ['Pipefitting', 'Drainage Systems'],
    isSaved: true,
    applicationStatus: null,
  },
  {
    id: 'opp-3',
    title: 'HVAC Maintenance Internship',
    type: 'internship',
    category: 'Facilities Management',
    organization: 'CoolRunnings Tech',
    location: 'Cape Town, South Africa',
    closing_date: '2024-09-01T23:59:59Z',
    description: 'Gain hands-on experience in troubleshooting and maintaining commercial HVAC systems. Work alongside senior technicians.',
    nqf_level: 3,
    featured: false,
    required_skills: ['HVAC Systems', 'Troubleshooting', 'R410A'],
    isSaved: false,
    applicationStatus: 'Applied',
  },
  {
    id: 'opp-4',
    title: 'EWSETA Engineering Bursary',
    type: 'bursary',
    category: 'Education',
    organization: 'EWSETA',
    location: 'Nationwide',
    closing_date: '2024-08-25T23:59:59Z',
    description: 'Full-cost bursary for students pursuing a diploma or degree in Electrical Engineering. Must have a strong academic record.',
    nqf_level: 6,
    featured: true,
    required_skills: ['Mathematics', 'Physical Science'],
    isSaved: false,
    applicationStatus: null,
  },
];
