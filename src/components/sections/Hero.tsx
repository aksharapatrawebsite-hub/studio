
import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary">
      {/* Background with robust overlay to prevent font merging */}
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
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Educational Movement</span>
              <span className="h-4 w-px bg-white/20"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-300">Est. 2024</span>
            </div>
            
            <h1 className="font-headline text-6xl md:text-8xl lg:text-[10rem] font-bold leading-[0.85] text-white">
              Free education <br/>
              <span className="text-accent italic font-light">has no boundaries.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-2xl border-l-2 border-accent pl-8">
              Every child has a right to education. Akshara-Patra is a flagship mission dedicated to institutionalizing educational equality for underserved rural communities.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <Button size="lg" variant="secondary" className="rounded-none px-12 h-16 shadow-[0_20px_50px_rgba(0,86,179,0.3)] hover:translate-y-[-4px] transition-all">
              Be a Champion of Education
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-none px-12 h-16 text-white border-white/20 hover:border-white hover:bg-white/5">
              Explore Our Mission
            </Button>
          </div>

          <div className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/10 max-w-3xl">
            <div className="space-y-1">
              <p className="text-4xl font-headline font-bold text-white">1M+</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500">Student Target</p>
            </div>
            <div className="space-y-1">
              <p className="text-4xl font-headline font-bold text-white">14yr</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500">Trust Legacy</p>
            </div>
            <div className="space-y-1">
              <p className="text-4xl font-headline font-bold text-white">100%</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500">Accountability</p>
            </div>
            <div className="space-y-1">
              <p className="text-4xl font-headline font-bold text-white">$10</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500">Monthly Impact</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
