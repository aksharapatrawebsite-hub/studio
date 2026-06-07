
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Globe } from 'lucide-react';

export function Hero() {
  const impactImg = PlaceHolderImages.find(img => img.id === 'hero-revathi-impact');

  return (
    <section className="relative min-h-[85vh] flex items-center pt-40 pb-24 overflow-hidden bg-white">
      {/* Subtle background element for institutional feel */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-1/4 z-0"></div>
      
      <div className="container mx-auto px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Text Content - Expanded to 8 columns */}
          <div className="lg:col-span-8 space-y-10 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/5 text-primary border border-primary/10">
              <Globe size={14} className="text-accent animate-spin-slow" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Providing Quality Education Globally</span>
            </div>
            
            <div className="space-y-8">
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-secondary">
                Quality education <br/>
                <span className="text-primary italic font-normal underline decoration-accent decoration-4 underline-offset-8">has no boundaries.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed border-l-4 border-accent pl-10 max-w-2xl">
                Providing quality education for underserved rural communities to realize their true potential. One child. One family. One generation at a time.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <Button size="lg" className="rounded-sm px-12 h-16 text-lg shadow-xl hover:scale-105 transition-all group bg-primary">
                Be a Champion
                <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-2" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-sm px-12 h-16 text-lg border-primary/20 hover:bg-primary/5">
                Our Global Vision
              </Button>
            </div>

            <div className="pt-10 grid grid-cols-3 gap-10 border-t border-slate-100 max-w-2xl">
              <div className="space-y-2">
                <p className="text-3xl font-headline font-bold text-primary">1M+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Student Target</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-headline font-bold text-primary">14yr</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Trust Legacy</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-headline font-bold text-primary">100%</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Accountability</p>
              </div>
            </div>
          </div>

          {/* Image Content - Reduced to 4 columns (approx 30% reduction from previous lg-cols-2) */}
          <div className="lg:col-span-4 relative group animate-in fade-in slide-in-from-right duration-1000 lg:ml-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-6 bg-accent/10 rounded-2xl rotate-3 group-hover:rotate-0 transition-transform duration-1000"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-[12px] border-white aspect-[4/5] bg-slate-100">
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
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl">
                 <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-primary mb-2">My Narrative</p>
                 <p className="font-headline text-xl italic text-secondary leading-tight">
                   "A single act of belief can alter the course of a life forever."
                 </p>
                 <p className="mt-4 text-[9px] font-bold text-accent uppercase tracking-widest">— Smt. Revathi Kamath</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
