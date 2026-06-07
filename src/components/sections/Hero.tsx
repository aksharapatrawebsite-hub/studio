
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Globe } from 'lucide-react';

export function Hero() {
  const impactImg = PlaceHolderImages.find(img => img.id === 'hero-revathi-impact');

  return (
    <section className="relative min-h-[85vh] flex items-center pt-32 pb-24 overflow-hidden bg-white">
      {/* Subtle background element for institutional feel */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-1/4 z-0"></div>
      
      <div className="container mx-auto px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/5 text-primary border border-primary/10">
              <Globe size={12} className="text-accent animate-spin-slow" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em]">Billion Hopes Philanthropic Fund</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.1] text-secondary">
                Quality education <br/>
                <span className="text-primary italic font-normal underline decoration-accent decoration-2 underline-offset-8">has no boundaries.</span>
              </h1>
              <p className="text-base md:text-lg text-slate-500 font-light leading-relaxed border-l-4 border-accent pl-8 max-w-xl">
                Providing quality education for underserved rural communities to realize their true potential. One child. One family. One generation at a time.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button size="default" className="rounded-sm px-8 h-12 text-xs shadow-lg hover:scale-105 transition-all group bg-primary">
                Be a Champion
                <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="default" variant="outline" className="rounded-sm px-8 h-12 text-xs border-primary/20 hover:bg-primary/5">
                Our Global Vision
              </Button>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-slate-100 max-w-lg">
              <div className="space-y-1">
                <p className="text-xl font-headline font-bold text-primary">1M+</p>
                <p className="text-[8px] font-bold uppercase tracking-widest text-slate-400">Student Target</p>
              </div>
              <div className="space-y-1">
                <p className="text-xl font-headline font-bold text-primary">14yr</p>
                <p className="text-[8px] font-bold uppercase tracking-widest text-slate-400">Trust Legacy</p>
              </div>
              <div className="space-y-1">
                <p className="text-xl font-headline font-bold text-primary">100%</p>
                <p className="text-[8px] font-bold uppercase tracking-widest text-slate-400">Accountability</p>
              </div>
            </div>
          </div>

          {/* Image Content - Square format for better alignment */}
          <div className="lg:col-span-5 relative group animate-in fade-in slide-in-from-right duration-1000">
            <div className="absolute -inset-4 bg-accent/5 rounded-2xl rotate-1 group-hover:rotate-0 transition-transform duration-1000"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-[8px] border-white aspect-square bg-slate-100">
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
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-5 rounded-xl shadow-xl border border-slate-100">
                 <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-primary mb-1">The Inspiration</p>
                 <p className="font-headline text-base italic text-secondary leading-tight">
                   "A single act of belief can alter the course of a life forever."
                 </p>
                 <p className="mt-3 text-[8px] font-bold text-accent uppercase tracking-widest">— Smt. Revathi Kamath</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
