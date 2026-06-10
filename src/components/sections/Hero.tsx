
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  const impactImg = PlaceHolderImages.find(img => img.id === 'hero-revathi-impact');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 md:pt-48 md:pb-32 overflow-hidden bg-white">
      {/* Background decoration - Desktop only skew */}
      <div className="absolute top-0 right-0 w-full md:w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-1/2 md:translate-x-1/4 z-0 pointer-events-none hidden md:block"></div>
      
      <div className="container mx-auto px-4 md:px-10 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Text Content Area */}
          <div className="lg:col-span-7 space-y-6 md:space-y-10 animate-in fade-in slide-in-from-left duration-700 text-center md:text-left">
            
            <div className="space-y-4 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/10 mb-2 mx-auto md:mx-0">
                <Sparkles size={12} className="text-accent" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Quality Education for All</span>
              </div>
              <h1 className="font-headline text-3xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] text-secondary">
                Quality education is every child's right.
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-slate-500 font-light leading-relaxed border-l-0 md:border-l-4 border-accent pl-0 md:pl-10 max-w-2xl mx-auto md:mx-0">
                Guided by the vision of Smt. Revathi Kamath—renowned philanthropist, environmentalist, and landscaper—this initiative builds upon the strong 14-year legacy of the AarogyaSeva Foundation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center md:justify-start">
              <Button asChild size="lg" className="w-full sm:w-auto rounded-xl px-10 h-14 text-sm shadow-xl hover:scale-105 transition-all group bg-primary">
                <Link href="/signup">
                  Become a volunteer
                  <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                asChild
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto rounded-xl px-10 h-14 text-sm border-primary/20 hover:bg-accent/5 hover:text-primary hover:border-accent/40 transition-all text-primary font-bold"
              >
                <Link href="/donate">
                  Donate Today
                </Link>
              </Button>
            </div>

            <div className="pt-8 grid grid-cols-3 gap-2 sm:gap-10 border-t border-slate-100 max-w-xl mx-auto md:mx-0">
              <div className="space-y-1">
                <p className="text-xl sm:text-3xl font-headline font-bold text-primary">1M+</p>
                <p className="text-[7px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-400">Student Target</p>
              </div>
              <div className="space-y-1">
                <p className="text-xl sm:text-3xl font-headline font-bold text-primary">14yr</p>
                <p className="text-[7px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-400">Foundation Legacy</p>
              </div>
              <div className="space-y-1">
                <p className="text-xl sm:text-3xl font-headline font-bold text-primary">100%</p>
                <p className="text-[7px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-400">Accountability</p>
              </div>
            </div>
          </div>

          {/* Image & Quote Card Area */}
          <div className="lg:col-span-5 relative group animate-in fade-in slide-in-from-right duration-1000 mt-16 lg:mt-0 px-2 sm:px-0">
            {/* Artistic border offset */}
            <div className="absolute -inset-2 md:-inset-8 bg-accent/5 rounded-[2rem] rotate-2 group-hover:rotate-0 transition-transform duration-1000 hidden md:block"></div>
            
            <div className="relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-[4px] md:border-[12px] border-white aspect-square bg-slate-100">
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
              {/* Gradient overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent"></div>
              
              {/* Inspiration Quote Card - Scaled for Desktop & Mobile */}
              <div className="absolute bottom-4 left-4 right-4 md:bottom-12 md:left-8 md:right-8 bg-white/95 backdrop-blur-md p-4 md:p-10 rounded-xl md:rounded-3xl shadow-2xl border border-slate-100 text-center">
                 <p className="text-[8px] md:text-[11px] font-black uppercase tracking-[0.2em] text-primary mb-1 md:mb-3">The Inspiration</p>
                 <p className="font-headline text-[13px] sm:text-lg md:text-2xl italic text-secondary leading-tight">
                   "A single act of belief can alter the course of a life forever."
                 </p>
                 <div className="mt-2 md:mt-8 space-y-0.5 md:space-y-1.5">
                   <p className="text-[9px] md:text-sm font-bold text-accent uppercase tracking-widest">— Smt. Revathi Kamath</p>
                   <p className="text-[7px] md:text-[10px] font-medium text-slate-400 uppercase tracking-[0.15em]">Philanthropist, Environmentalist & Landscaper</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
