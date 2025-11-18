
'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useState, useTransition, useCallback } from 'react';
import { generateSearchSuggestions } from '@/app/actions';
import { useDebounce } from '@/hooks/use-debounce';
import { cn } from '@/lib/utils';

export function Hero() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const fetchSuggestions = useCallback((searchQuery: string) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }
    startTransition(async () => {
      const result = await generateSearchSuggestions({ query: searchQuery });
      setSuggestions(result.suggestions);
    });
  }, []);

  const debouncedFetchSuggestions = useDebounce(fetchSuggestions, 300);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    debouncedFetchSuggestions(newQuery);
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setSuggestions([]);
  }

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-headline font-bold md:text-6xl drop-shadow-lg">
          Discover Africa&apos;s Finest Artisans
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90 drop-shadow-md">
          Explore a vibrant marketplace of traditional and contemporary skills. Connect, collaborate, and create with masters of their craft.
        </p>
        <div className="mt-8 w-full max-w-xl">
            <div className="relative">
                <div className="flex w-full items-center space-x-2 rounded-lg bg-white p-2 shadow-lg">
                    <Input
                        type="search"
                        placeholder="Search for skills like 'pottery', 'beadwork'..."
                        className="flex-1 border-0 bg-transparent text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
                        value={query}
                        onChange={handleInputChange}
                    />
                    <Button type="submit" className="bg-accent hover:bg-accent/90">
                        <Search className="h-5 w-5" />
                        <span className="ml-2 hidden sm:inline">Search</span>
                    </Button>
                </div>
                {suggestions.length > 0 && (
                  <div className="absolute top-full mt-2 w-full rounded-md border bg-card p-2 shadow-lg">
                    <ul className="space-y-1">
                      {suggestions.map((suggestion, index) => (
                        <li key={index}>
                           <button 
                              onClick={() => handleSuggestionClick(suggestion)}
                              className="w-full text-left p-2 rounded-md text-foreground hover:bg-accent hover:text-accent-foreground"
                           >
                              {suggestion}
                           </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
        </div>
      </div>
    </section>
  );
}
