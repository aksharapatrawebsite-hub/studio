
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRightLeft, MapPin, Eye } from 'lucide-react';

export function ImpactGallery() {
  const schools = [
    {
      id: 'halegeri',
      name: 'Hallegera Village School',
      location: 'Hallegera',
      before: PlaceHolderImages.find(img => img.id === 'halegeri-before'),
      after: PlaceHolderImages.find(img => img.id === 'halegeri-after'),
      impact: 'Restoring a 35-year legacy of dreams left unfinished by Tamanna.'
    },
    {
      id: 'bessegarhalli',
      name: 'Bessegarhalli Village School',
      location: 'Bessegarhalli',
      before: PlaceHolderImages.find(img => img.id === 'bessegarhalli-before'),
      after: PlaceHolderImages.find(img => img.id === 'bessegarhalli-after'),
      impact: 'Infrastructure betterment including safe sanitation and ETM labs.'
    },
    {
      id: 'naganayakanahalli',
      name: 'Naganayakanahalli School',
      location: 'Naganayakanahalli',
      before: PlaceHolderImages.find(img => img.id === 'naganayakanahalli-before'),
      after: PlaceHolderImages.find(img => img.id === 'naganayakanahalli-after'),
      impact: 'Clean drinking water systems and upgraded classroom facilities.'
    }
  ];

  const [activeView, setActiveView] = useState<Record<string, 'before' | 'after'>>({
    halegeri: 'after',
    bessegarhalli: 'after',
    naganayakanahalli: 'after'
  });

  const toggleView = (id: string) => {
    setActiveView(prev => ({
      ...prev,
      [id]: prev[id] === 'before' ? 'after' : 'before'
    }));
  };

  return (
    <section id="impact" className="py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 border-b border-slate-200 pb-12">
          <div className="max-w-2xl space-y-6">
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.4em]">Impact Pilots</h2>
            <h3 className="font-headline text-5xl md:text-6xl font-bold text-primary">Seeing is Believing.</h3>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              We have witnessed the difficult realities rural children face. Our first three school restorations represent our tangible commitment to change.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary/50">Next Milestone</p>
              <p className="font-headline text-xl font-bold text-primary italic">Official Launch</p>
              <p className="text-xs text-accent font-bold">12th June 2026</p>
            </div>
            <div className="h-12 w-px bg-slate-100"></div>
            <p className="text-4xl font-headline font-bold text-primary">03</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {schools.map((school) => {
            const currentImg = activeView[school.id] === 'before' ? school.before : school.after;
            return (
              <div key={school.id} className="group relative">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 bg-slate-200">
                  {currentImg ? (
                    <Image 
                      src={currentImg.imageUrl}
                      alt={school.name}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-105"
                      data-ai-hint={currentImg.imageHint}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                      Image Placeholder
                    </div>
                  )}
                  
                  {/* Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent"></div>
                  
                  {/* Header Info */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white">
                       <MapPin className="w-3 h-3 text-accent" />
                       <span className="text-[10px] font-bold uppercase tracking-widest">{school.location}</span>
                    </div>
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      onClick={() => toggleView(school.id)}
                      className="rounded-full h-10 px-4 bg-white/90 hover:bg-white text-primary backdrop-blur-md border-none shadow-lg text-[10px]"
                    >
                      <ArrowRightLeft className="w-3 h-3 mr-2" />
                      View {activeView[school.id] === 'before' ? 'Restoration' : 'Reality'}
                    </Button>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-8 left-8 right-8 space-y-3">
                    <div className={`inline-block px-3 py-1 rounded-sm text-[9px] font-black uppercase tracking-widest text-white ${activeView[school.id] === 'before' ? 'bg-orange-600' : 'bg-green-600'}`}>
                      {activeView[school.id]} Restoration
                    </div>
                    <h4 className="font-headline text-3xl font-bold text-white leading-tight">{school.name}</h4>
                    <p className="text-white/80 font-light text-sm italic leading-relaxed">
                      {school.impact}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
