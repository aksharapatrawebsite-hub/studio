import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-primary">
      {/* Institutional Background Overlay */}
      <div className="absolute inset-0 z-0">
        {heroImg && (
          <Image 
            src={heroImg.imageUrl} 
            alt={heroImg.description} 
            fill 
            className="object-cover opacity-15 grayscale"
            priority
            data-ai-hint={heroImg.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent"></div>
        {/* Subtle Texture/Pattern can be added via CSS if needed */}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-1 border-l-4 border-accent bg-white/5 backdrop-blur-sm">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Educational Movement</span>
              <span className="h-1 w-1 rounded-full bg-slate-500"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-300">Est. 2024</span>
            </div>
            
            <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] text-white">
              Free education <br/>
              <span className="text-accent italic font-light">has no boundaries.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-2xl border-l border-white/20 pl-8">
              Every child has a right to education. Akshara-Patra is a flagship mission dedicated to institutionalizing educational equality for underserved rural communities.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <Button size="lg" variant="secondary" className="shadow-[0_20px_50px_rgba(0,86,179,0.3)]">
              Be a Champion of Education
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white/20 hover:border-white hover:bg-white/5">
              Our Visionary Narrative
            </Button>
          </div>

          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/10">
            <div className="space-y-1">
              <p className="text-3xl font-headline font-bold text-white">1M+</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">Student Target</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-headline font-bold text-white">14yr</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">Trust Legacy</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-headline font-bold text-white">100%</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">Accountability</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-headline font-bold text-white">$10</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">Monthly Impact</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}