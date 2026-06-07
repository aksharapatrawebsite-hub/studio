
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, ArrowRight } from 'lucide-react';

export function ImpactGallery() {
  const schools = [
    {
      id: 'bessegarhalli',
      name: 'Bessegarhalli Village School',
      location: 'Bessegarhalli',
      images: {
        before: PlaceHolderImages.find(img => img.id === 'bessegarhalli-before'),
        during: PlaceHolderImages.find(img => img.id === 'bessegarhalli-before'),
        after: PlaceHolderImages.find(img => img.id === 'bessegarhalli-after'),
      },
      impact: 'Infrastructure betterment including safe sanitation and ETM labs.'
    },
    {
      id: 'halegeri',
      name: 'Hallegera Village School',
      location: 'Hallegera',
      images: {
        before: PlaceHolderImages.find(img => img.id === 'halegeri-before'),
        during: PlaceHolderImages.find(img => img.id === 'halegeri-before'),
        after: PlaceHolderImages.find(img => img.id === 'halegeri-after'),
      },
      impact: 'Restoring a 35-year legacy of dreams left unfinished by Tamanna.'
    },
    {
      id: 'naganayakanahalli',
      name: 'Naganayakanahalli School',
      location: 'Naganayakanahalli',
      images: {
        before: PlaceHolderImages.find(img => img.id === 'naganayakanahalli-before'),
        during: PlaceHolderImages.find(img => img.id === 'naganayakanahalli-before'),
        after: PlaceHolderImages.find(img => img.id === 'naganayakanahalli-after'),
      },
      impact: 'Clean drinking water systems and upgraded classroom facilities.'
    }
  ];

  return (
    <section id="impact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-16 space-y-6">
          <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.4em]">Previous Achievements</h2>
          <h3 className="font-headline text-4xl md:text-6xl font-bold text-primary italic leading-tight">Timeline of Transformation</h3>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Witness the tangible change across our initial pilot schools. We move from dilapidated realities to vibrant, safe, and modern learning environments.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {schools.map((school) => (
            <div key={school.id} className="space-y-6 bg-white p-8 rounded-[2rem] shadow-lg hover:shadow-xl transition-all duration-500 border border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-primary">
                  <MapPin size={16} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{school.location}</span>
                </div>
              </div>

              <Tabs defaultValue="after" className="w-full">
                <TabsList className="grid grid-cols-3 w-full mb-4 bg-slate-50 border border-slate-100 h-10 p-1 rounded-full">
                  <TabsTrigger value="before" className="rounded-full text-[9px] uppercase font-bold tracking-widest">Before</TabsTrigger>
                  <TabsTrigger value="during" className="rounded-full text-[9px] uppercase font-bold tracking-widest">During</TabsTrigger>
                  <TabsTrigger value="after" className="rounded-full text-[9px] uppercase font-bold tracking-widest">After</TabsTrigger>
                </TabsList>

                {(['before', 'during', 'after'] as const).map((state) => (
                  <TabsContent key={state} value={state} className="mt-0 outline-none">
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl bg-slate-100 group">
                      {school.images[state] && school.images[state]?.imageUrl ? (
                        <Image 
                          src={school.images[state]!.imageUrl}
                          alt={`${school.name} ${state}`}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          data-ai-hint={school.images[state]!.imageHint}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest text-[10px]">Image Loading...</div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white bg-accent mb-3 shadow-md">
                          {state} Restoration
                        </div>
                        <h4 className="font-headline text-2xl font-bold text-white leading-tight">{school.name}</h4>
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
              <div className="space-y-3">
                <p className="text-slate-500 text-base italic leading-relaxed">"{school.impact}"</p>
                <button className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.2em] hover:text-accent transition-colors">
                  View Utilization Report <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
