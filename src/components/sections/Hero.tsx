import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden bg-background">
      {/* Narrative Background Overlay */}
      <div className="absolute inset-0 z-0">
        {heroImg && (
          <Image 
            src={heroImg.imageUrl} 
            alt={heroImg.description} 
            fill 
            className="object-cover opacity-20 grayscale-[40%]"
            priority
            data-ai-hint={heroImg.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/60 to-background"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl space-y-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-accent/10 text-accent border border-accent/20">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Launching June 12, 2026</span>
          </div>
          
          <h1 className="font-headline text-5xl md:text-8xl font-bold leading-[0.95] text-primary">
            Every great transformation <br/>
            <span className="text-accent italic font-normal">begins with something small.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-2xl">
            "Akshara-Patra is built on a simple but powerful idea: that even a modest contribution, given consistently, can alter the course of a life forever."
            <span className="block mt-4 text-sm font-bold uppercase tracking-widest text-primary">— Smt. Revathi Kamath</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 pt-6">
            <Button size="lg" className="rounded-full px-12 h-16 text-lg shadow-2xl bg-primary text-white hover:bg-accent transition-all group">
              Be a Champion of Education
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-lg border-primary/20 hover:bg-primary/5">
              Explore Our Mission
            </Button>
          </div>

          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-primary/5">
            <div className="space-y-1">
              <p className="text-3xl font-headline font-bold text-primary">1M+</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground opacity-70">Students Target</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-headline font-bold text-primary">14 Yrs</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground opacity-70">Trust Legacy</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-headline font-bold text-primary">100%</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground opacity-70">Transparency</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-headline font-bold text-primary">$10</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground opacity-70">Monthly Investment</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}