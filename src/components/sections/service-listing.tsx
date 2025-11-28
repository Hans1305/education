import Image from 'next/image';
import { artisans, type Artisan } from '@/lib/artisans-data';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

export function ServiceListing() {
  return (
    <section id="artisans" className="bg-background py-16 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-as-header font-bold md:text-4xl text-foreground">
            Featured Artisans
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg font-as-body">
            Meet the talented individuals behind the craft, ready to bring your projects to life.
          </p>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {artisans.map((artisan: Artisan) => (
            <Card key={artisan.id} className="overflow-hidden transition-shadow duration-300 hover:shadow-as-subtle rounded-as-card bg-card">
              <CardHeader className="p-0">
                <div className="aspect-square w-full overflow-hidden">
                  <Image
                    src={artisan.image.imageUrl}
                    alt={`Portrait of ${artisan.name}`}
                    data-ai-hint={artisan.image.imageHint}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-xl font-bold font-as-header text-foreground">{artisan.name}</CardTitle>
                <p className="mt-1 text-primary font-as-body">{artisan.skill}</p>
                <div className="mt-2 flex items-center text-sm text-muted-foreground font-as-body">
                  <MapPin className="mr-1 h-4 w-4" />
                  <span>{artisan.location}</span>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full rounded-as-button border-as-outer border-foreground" variant="outline">View Portfolio</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
