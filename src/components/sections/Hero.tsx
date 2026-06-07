
import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')!;

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image 
          src={heroImg.imageUrl} 
          alt={heroImg.description} 
          fill 
          className="object-cover opacity-20"
          priority
          data-ai-hint={heroImg.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide">
            A Flagship Initiative of The Billion Hopes Philanthropic Fund
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold leading-[1.1] text-primary">
            Be a champion of education. <span className="text-accent italic font-normal">One child. One family. One generation at a time.</span>
          </h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Akshara means <span className="text-primary font-semibold">Letters</span>, and Patra means a <span className="text-primary font-semibold">Vessel</span>. We are on a mission to fill this vessel of knowledge for 1 Million+ students globally by 2027.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="rounded-full px-10 text-lg shadow-xl hover:scale-105 transition-transform">
              Adopt a Child's Education
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-10 text-lg border-primary/20 hover:bg-primary/5">
              Explore Our Vision
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
