import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

const AppStoreIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17.22 3c-3.41 0-5.72 4.22-5.72 4.22a21.46 21.46 0 0 1 3.22 8.79Z" /><path d="M12 20.94c-1.5 0-2.75 1.06-4 1.06-3 0-6-8-6-12.22A4.91 4.91 0 0 1 6.78 3C10.2 3 12.5 7.22 12.5 7.22a21.46 21.46 0 0 0-3.22 8.79Z" /></svg>
);

const PlayStoreIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 18-9L3 3v18Z" /><path d="m11.2 15.6 3.4-3.6-3.4-3.6" /><path d="M3 21c9.4-4.7 18-9 18-9" /><path d="M3 3c9.4 4.7 18 9 18 9" /></svg>
);


export function MobileApp() {
  const appImage = PlaceHolderImages.find((p) => p.id === 'mobile-app-showcase');

  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-as-header font-bold md:text-4xl">
            Craftsmanship in Your Pocket
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Take the marketplace with you. Our mobile app makes it easier than ever to discover, connect, and collaborate with artisans on the go.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-secondary">
              <AppStoreIcon />
              <span className="ml-2">Download on the App Store</span>
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <PlayStoreIcon />
              <span className="ml-2">Get it on Google Play</span>
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          {appImage && (
            <Image
              src={appImage.imageUrl}
              alt={appImage.description}
              data-ai-hint={appImage.imageHint}
              width={300}
              height={600}
              className="rounded-2xl shadow-2xl transform rotate-3"
            />
          )}
        </div>
      </div>
    </section>
  );
}
