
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
    <section id="impact" className="py-28 bg-slate-50">
      <div className="container mx-auto px-8 max-w-7xl">
        <div className="max-w-4xl mb-20 space-y-8">
          <h2 className="text-[12px] font-bold text-accent uppercase tracking-[0.4em]">Previous Achievements</h2>
          <h3 className="font-headline text-5xl md:text-7xl font-bold text-primary italic leading-tight">Timeline of Transformation</h3>
          <p className="text-2xl text-slate-500 font-light leading-relaxed">
            Witness the tangible change across our initial pilot schools. We move from dilapidated realities to vibrant, safe, and modern learning environments.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {schools.map((school) => (
            <div key={school.id} className="space-y-8 bg-white p-10 rounded-[3rem] shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100 group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-primary">
                  <MapPin size={20} className="text-accent" />
                  <span className="text-[11px] font-black uppercase tracking-widest">{school.location}</span>
                </div>
              </div>

              <Tabs defaultValue="after" className="w-full">
                <TabsList className="grid grid-cols-3 w-full mb-6 bg-slate-50 border border-slate-100 h-11 p-1 rounded-full">
                  <TabsTrigger value="before" className="rounded-full text-[10px] uppercase font-black tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white">Before</TabsTrigger>
                  <TabsTrigger value="during" className="rounded-full text-[10px] uppercase font-black tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white">During</TabsTrigger>
                  <TabsTrigger value="after" className="rounded-full text-[10px] uppercase font-black tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white">After</TabsTrigger>
                </TabsList>

                {(['before', 'during', 'after'] as const).map((state) => (
                  <TabsContent key={state} value={state} className="mt-0 outline-none">
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-slate-100">
                      {school.images[state] && school.images[state]?.imageUrl ? (
                        <Image 
                          src={school.images[state]!.imageUrl}
                          alt={`${school.name} ${state}`}
                          fill
                          className="object-cover transition-transform duration-1000 group-hover:scale-105"
                          data-ai-hint={school.images[state]!.imageHint}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest text-[11px]">Image Loading...</div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-60"></div>
                      <div className="absolute bottom-8 left-8 right-8">
                        <div className="inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white bg-accent mb-4 shadow-xl">
                          {state} Restoration
                        </div>
                        <h4 className="font-headline text-3xl font-bold text-white leading-tight">{school.name}</h4>
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
              <div className="space-y-6">
                <p className="text-slate-500 text-lg italic leading-relaxed">"{school.impact}"</p>
                <button className="flex items-center gap-3 text-primary font-black text-[11px] uppercase tracking-[0.25em] hover:text-accent transition-colors">
                  View Utilization Report <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
