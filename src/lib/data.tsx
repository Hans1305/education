

import { Gem, Hammer, Paintbrush, Scissors, Scan, Palette, Briefcase, Sprout, Aperture, Axe, type LucideIcon, Wrench, Plug, Droplets, Sun, Thermometer, ShieldCheck, Car, Tractor, HardHat, Waves, Signal, DoorClosed, Utensils } from 'lucide-react';
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export interface Skill {
  name: string;
  description: string;
  Icon: LucideIcon;
}

export const skills: Skill[] = [
  { name: 'Pottery', description: 'Clay shaping and firing.', Icon: Scan },
  { name: 'Woodworking', description: 'Carving and furniture.', Icon: Hammer },
  { name: 'Textiles', description: 'Weaving and dyeing.', Icon: Scissors },
  { name: 'Beadwork', description: 'Jewelry and decoration.', Icon: Gem },
  { name: 'Painting', description: 'Canvas and mural art.', Icon: Paintbrush },
  { name: 'Metalwork', description: 'Forging and sculpture.', Icon: Palette },
  { name: 'Leatherworking', description: 'Crafting bags, shoes, and accessories.', Icon: Briefcase },
  { name: 'Basket Weaving', description: 'Interlacing natural fibers.', Icon: Sprout },
  { name: 'Jewelry Making', description: 'Designing and creating wearable art.', Icon: Aperture },
  { name: 'Sculpture', description: 'Three-dimensional art forms.', Icon: Axe },
  { name: 'Electrical', description: 'Residential/commercial wiring, safety, code compliance', Icon: Plug },
  { name: 'Plumbing', description: 'Pipefitting, drainage, water systems, installation', Icon: Droplets },
  { name: 'Solar', description: 'PV installation, maintenance, grid integration', Icon: Sun },
  { name: 'HVAC', description: 'Residential & Commercial (R410A, VRF systems, troubleshooting)', Icon: Thermometer },
  { name: 'General Maintenance', description: 'Multi-family, facilities maintenance', Icon: Wrench },
  { name: 'Welding & Fabrication', description: 'MIG/TIG/ARC, structural steel, pipeline', Icon: ShieldCheck },
  { name: 'Automotive Mechanics', description: 'Diesel/petrol engines, diagnostics, EV basics', Icon: Car },
  { name: 'Agricultural Equipment', description: 'Tractor maintenance, irrigation systems', Icon: Tractor },
  { name: 'Construction & Masonry', description: 'Bricklaying, concrete work, scaffolding', Icon: HardHat },
  { name: 'Water Treatment', description: 'Rural water systems, pump maintenance', Icon: Waves },
  { name: 'Telecommunications', description: 'Fiber optics, tower installation', Icon: Signal },
  { name: 'Carpentry & Joinery', description: 'Furniture, roofing, formwork', Icon: DoorClosed },
  { name: 'Hospitality Equipment', description: 'Commercial kitchen maintenance, refrigeration', Icon: Utensils },
];

export interface Artisan {
  id: string;
  name: string;
  skill: string;
  location: string;
  image: ImagePlaceholder;
}

const getImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) {
        throw new Error(`Placeholder image with id "${id}" not found.`);
    }
    return img;
}

export const artisans: Artisan[] = [
  {
    id: '1',
    name: 'Amina Okoro',
    skill: 'Pottery',
    location: 'Lagos, Nigeria',
    image: getImage('artisan-1'),
  },
  {
    id: '2',
    name: 'Kwame Mensah',
    skill: 'Woodworking',
    location: 'Accra, Ghana',
    image: getImage('artisan-2'),
  },
  {
    id: '3',
    name: 'Zola Nkosi',
    skill: 'Textiles & Weaving',
    location: 'Cape Town, South Africa',
    image: getImage('artisan-3'),
  },
  {
    id: '4',
    name: 'Jelani Adebayo',
    skill: 'Metalwork',
    location: 'Nairobi, Kenya',
    image: getImage('artisan-4'),
  },
];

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
