
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Globe } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  const impactImg = PlaceHolderImages.find(img => img.id === 'hero-revathi-impact');

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center pt-24 pb-12 md:pt-48 md:pb-32 overflow-hidden bg-white">
      {/* Subtle background element */}
      <div className="absolute top-0 right-0 w-full md:w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-1/2 md:translate-x-1/4 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-10 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 md:gap-3 px-3 py-1.5 md:px-6 md:py-2.5 rounded-full bg-primary/5 text-primary border border-primary/10">
              <Globe size={12} className="text-accent animate-spin-slow md:w-4 md:h-4" />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em]">Billion Hopes Philanthropic Fund</span>
            </div>
            
            <div className="space-y-4 md:space-y-6">
              <h1 className="font-headline text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.2] md:leading-[1.1] text-secondary">
                Quality education <br className="hidden sm:block" />
                <span className="text-primary italic font-normal underline decoration-accent decoration-2 underline-offset-8">has no boundaries.</span>
              </h1>
              <p className="text-sm md:text-xl text-slate-500 font-light leading-relaxed border-l-4 border-accent pl-4 md:pl-10 max-w-2xl">
                Providing quality education for underserved rural communities to realize their true potential. One child. One family. One generation at a time.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-6 pt-2 md:pt-4">
              <Button asChild size="lg" className="w-full sm:w-auto rounded-xl md:rounded-sm px-8 h-12 md:h-14 text-xs md:text-sm shadow-xl hover:scale-105 transition-all group bg-primary">
                <Link href="/signup">
                  Become a volunteer
                  <ArrowRight className="ml-2 md:ml-3 w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                asChild
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto rounded-xl md:rounded-sm px-8 h-12 md:h-14 text-xs md:text-sm border-primary/20 hover:bg-accent/5 hover:text-primary hover:border-accent/40 transition-all text-primary font-bold"
              >
                <Link href="#impact">
                  Explore our works
                </Link>
              </Button>
            </div>

            <div className="pt-6 md:pt-8 grid grid-cols-3 gap-4 md:gap-10 border-t border-slate-100 max-w-xl">
              <div className="space-y-1">
                <p className="text-lg md:text-2xl font-headline font-bold text-primary">1M+</p>
                <p className="text-[7px] md:text-[9px] font-bold uppercase tracking-widest text-slate-400">Student Target</p>
              </div>
              <div className="space-y-1">
                <p className="text-lg md:text-2xl font-headline font-bold text-primary">14yr</p>
                <p className="text-[7px] md:text-[9px] font-bold uppercase tracking-widest text-slate-400">Trust Legacy</p>
              </div>
              <div className="space-y-1">
                <p className="text-lg md:text-2xl font-headline font-bold text-primary">100%</p>
                <p className="text-[7px] md:text-[9px] font-bold uppercase tracking-widest text-slate-400">Accountability</p>
              </div>
            </div>
          </div>

          {/* Image Content - Optimized sizing for mobile */}
          <div className="lg:col-span-5 relative group animate-in fade-in slide-in-from-right duration-1000 mt-8 lg:mt-0">
            <div className="absolute -inset-2 md:-inset-6 bg-accent/5 rounded-2xl rotate-1 group-hover:rotate-0 transition-transform duration-1000"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-[4px] md:border-[10px] border-white aspect-square bg-slate-100">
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
              
              <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6 bg-white/95 backdrop-blur-md p-3 md:p-6 rounded-lg md:rounded-xl shadow-xl border border-slate-100">
                 <p className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.2em] text-primary mb-1">The Inspiration</p>
                 <p className="font-headline text-sm md:text-lg italic text-secondary leading-tight">
                   "A single act of belief can alter the course of a life forever."
                 </p>
                 <div className="mt-2 md:mt-4 space-y-0.5 md:space-y-1">
                   <p className="text-[8px] md:text-[10px] font-bold text-accent uppercase tracking-widest">— Smt. Revathi Kamath</p>
                   <p className="text-[6px] md:text-[8px] font-medium text-slate-400 uppercase tracking-[0.15em]">Philanthropist, Environmentalist & Entrepreneur</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
