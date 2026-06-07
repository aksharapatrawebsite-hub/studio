
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin } from 'lucide-react';

export function ImpactGallery() {
  const getImg = (id: string) => PlaceHolderImages.find(img => img.id === id);

  const sections = [
    {
      title: "The Reality",
      subtitle: "The Unfinished Dream (Before)",
      images: [
        getImg('halegeri-before-1'),
        getImg('halegeri-before-2'),
        getImg('halegeri-before-3'),
      ]
    },
    {
      title: "The Journey",
      subtitle: "Restoration in Progress (WIP)",
      images: [
        getImg('halegeri-wip-1'),
        getImg('halegeri-wip-2'),
        getImg('halegeri-wip-3'),
        getImg('halegeri-wip-4'),
        getImg('halegeri-wip-5'),
        getImg('halegeri-wip-6'),
      ]
    },
    {
      title: "The Dream",
      subtitle: "Vibrant New Beginning (After)",
      images: [
        getImg('halegeri-after-1'),
        getImg('halegeri-after-2'),
        getImg('halegeri-after-3'),
      ]
    }
  ];

  return (
    <section id="impact" className="py-28 bg-slate-50">
      <div className="container mx-auto px-8 max-w-7xl">
        <div className="max-w-4xl mb-20 space-y-8">
          <div className="flex items-center gap-4 text-primary mb-6">
            <MapPin size={24} className="text-accent" />
            <span className="text-sm font-black uppercase tracking-[0.3em]">Hallegera Village School</span>
          </div>
          <h3 className="font-headline text-5xl md:text-7xl font-bold text-primary italic leading-tight">Timeline of Transformation</h3>
          <p className="text-2xl text-slate-500 font-light leading-relaxed">
            Witness the exhaustive journey of restoring a 35-year legacy. From dilapidated structures to modern educational hubs, every brick tells a story of renewed hope.
          </p>
        </div>

        <div className="space-y-24">
          {sections.map((section, idx) => (
            <div key={idx} className="space-y-12">
              <div className="border-l-4 border-accent pl-8">
                <h4 className="text-[12px] font-black text-accent uppercase tracking-[0.4em] mb-2">{section.title}</h4>
                <h5 className="font-headline text-3xl font-bold text-secondary">{section.subtitle}</h5>
              </div>

              <div className={`grid gap-8 ${section.images.length === 6 ? 'md:grid-cols-3' : 'md:grid-cols-3'}`}>
                {section.images.map((img, i) => (
                  <div key={i} className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-white bg-slate-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
                    {img ? (
                      <Image 
                        src={img.imageUrl}
                        alt={img.description}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        data-ai-hint={img.imageHint}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300 italic">Image Coming Soon</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                      <p className="text-xs font-bold text-white uppercase tracking-widest">{img?.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
