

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
