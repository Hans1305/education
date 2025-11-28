import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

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
