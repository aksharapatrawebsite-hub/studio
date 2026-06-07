
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  const impactImg = PlaceHolderImages.find(img => img.id === 'hero-revathi-impact');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden bg-white">
      {/* Background Graphic Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -skew-x-12 translate-x-1/4 z-0"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              <Sparkles size={14} className="animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Champion of Education</span>
            </div>
            
            <div className="space-y-6">
              <h1 className="font-headline text-5xl md:text-7xl font-bold leading-[1.1] text-secondary">
                Quality education <br/>
                <span className="text-primary italic font-normal">has no boundaries.</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed border-l-4 border-accent pl-8">
                Every child has a right to education. Akshara-Patra is a flagship mission dedicated to institutionalizing educational equality for underserved rural communities and providing quality education globally.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <Button size="lg" className="rounded-full px-10 h-16 text-lg shadow-xl hover:scale-105 transition-all group">
                Be a Champion
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-10 h-16 text-lg border-primary/20 hover:bg-primary/5">
                Our Vision
              </Button>
            </div>

            <div className="pt-10 grid grid-cols-3 gap-8 border-t border-slate-100">
              <div className="space-y-1">
                <p className="text-2xl font-headline font-bold text-primary">1M+</p>
                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Students</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-headline font-bold text-primary">14yr</p>
                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Legacy</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-headline font-bold text-primary">100%</p>
                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Trust</p>
              </div>
            </div>
          </div>

          <div className="relative group animate-in fade-in slide-in-from-right duration-1000 delay-200">
            {/* Elegant Image Frame */}
            <div className="absolute -inset-4 bg-primary/5 rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700"></div>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-white aspect-[4/5] md:aspect-square bg-slate-200">
              {impactImg && (
                <Image 
                  src={impactImg.imageUrl} 
                  alt={impactImg.description} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  priority
                  data-ai-hint={impactImg.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl">
                 <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-1">Impact in Action</p>
                 <p className="font-headline text-lg italic text-secondary leading-tight">
                   "One child. One family. One generation at a time."
                 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
