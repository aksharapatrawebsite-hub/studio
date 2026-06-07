"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRightLeft, MapPin } from 'lucide-react';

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
    <section id="impact" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="max-w-2xl space-y-6">
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.4em]">Initial Pilots</h2>
            <h3 className="font-headline text-5xl font-bold text-primary">Seeing is Believing.</h3>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              We are beginning with three rural school betterment projects that represent the difficult realities rural children face—and our commitment to change them.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-secondary/50 p-6 rounded-2xl border border-accent/10">
            <div className="text-right">
              <p className="text-sm font-bold text-primary uppercase tracking-widest">Official Launch</p>
              <p className="text-xs text-accent font-medium">Friday, 12th June 2026</p>
            </div>
            <div className="h-10 w-px bg-accent/20"></div>
            <p className="text-3xl font-headline font-bold text-primary">03</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {schools.map((school) => {
            const currentImg = activeView[school.id] === 'before' ? school.before : school.after;
            return (
              <div key={school.id} className="group">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-muted">
                  {currentImg && (
                    <Image 
                      src={currentImg.imageUrl}
                      alt={school.name}
                      fill
                      className="object-cover transition-opacity duration-700"
                      data-ai-hint={currentImg.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
                  
                  <div className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white">
                     <MapPin className="w-3 h-3 text-accent" />
                     <span className="text-[10px] font-bold uppercase tracking-widest">{school.location}</span>
                  </div>

                  <div className="absolute bottom-8 left-8 right-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white ${activeView[school.id] === 'before' ? 'bg-orange-500' : 'bg-green-500'}`}>
                        {activeView[school.id]} Restoration
                      </div>
                      <Button 
                        variant="secondary" 
                        size="icon" 
                        onClick={() => toggleView(school.id)}
                        className="rounded-full h-10 w-10 bg-white/20 hover:bg-white text-white hover:text-primary backdrop-blur-md border-none"
                      >
                        <ArrowRightLeft className="w-4 h-4" />
                      </Button>
                    </div>
                    <h4 className="font-headline text-3xl font-bold text-white">{school.name}</h4>
                    <p className="text-white/70 font-light text-sm italic leading-relaxed line-clamp-2">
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