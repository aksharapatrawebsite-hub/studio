import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-[85vh] flex items-center pt-20 overflow-hidden bg-primary">
      {/* Institutional Background Overlay */}
      <div className="absolute inset-0 z-0">
        {heroImg && (
          <Image 
            src={heroImg.imageUrl} 
            alt={heroImg.description} 
            fill 
            className="object-cover opacity-20 grayscale"
            priority
            data-ai-hint={heroImg.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Formal Launch: June 12, 2026</span>
          </div>
          
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-white max-w-3xl">
            Free education <br/>
            <span className="text-accent italic font-normal">has no boundaries.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-2xl border-l-2 border-accent pl-6">
            Every child has a right to education. Akshara-Patra is a flagship movement dedicated to institutionalizing educational equality for underserved rural communities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="rounded-md px-10 h-14 text-md bg-accent hover:bg-accent/90 transition-all font-semibold">
              Be a Champion of Education
            </Button>
            <Button size="lg" variant="outline" className="rounded-md px-10 h-14 text-md text-white border-white/30 hover:bg-white/10 transition-all">
              Transparency Dashboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}