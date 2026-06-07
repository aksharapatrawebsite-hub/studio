
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function ImpactGallery() {
  const getImg = (id: string) => PlaceHolderImages.find(img => img.id === id);

  const schools = [
    {
      id: "hallegera",
      name: "Hallegera Village School",
      sections: [
        {
          title: "The Reality",
          subtitle: "The Unfinished Dream (Before)",
          images: [getImg('halegeri-before-1'), getImg('halegeri-before-2'), getImg('halegeri-before-3')]
        },
        {
          title: "The Journey",
          subtitle: "Restoration in Progress (WIP)",
          images: [
            getImg('halegeri-wip-1'), getImg('halegeri-wip-2'), getImg('halegeri-wip-3'),
            getImg('halegeri-wip-4'), getImg('halegeri-wip-5'), getImg('halegeri-wip-6')
          ]
        },
        {
          title: "The Dream",
          subtitle: "Vibrant New Beginning (After)",
          images: [getImg('halegeri-after-1'), getImg('halegeri-after-2'), getImg('halegeri-after-3')]
        }
      ]
    },
    {
      id: "bessegarhalli",
      name: "Bessegarhalli Village School",
      sections: [
        {
          title: "The Reality",
          subtitle: "Initial Constraints (Before)",
          images: [getImg('besse-before-1'), getImg('besse-before-2'), getImg('besse-before-3')]
        },
        {
          title: "The Journey",
          subtitle: "Institutional Rebuilding (WIP)",
          images: [
            getImg('besse-wip-1'), getImg('besse-wip-2'), getImg('besse-wip-3'),
            getImg('besse-wip-4'), getImg('besse-wip-5'), getImg('besse-wip-6')
          ]
        },
        {
          title: "The Dream",
          subtitle: "Modern Learning Center (After)",
          images: [getImg('besse-after-1'), getImg('besse-after-2'), getImg('besse-after-3')]
        }
      ]
    },
    {
      id: "naganayakanahalli",
      name: "Naganayakanahalli Village School",
      sections: [
        {
          title: "The Reality",
          subtitle: "Facility Gaps (Before)",
          images: [getImg('naga-before-1'), getImg('naga-before-2'), getImg('naga-before-3')]
        },
        {
          title: "The Journey",
          subtitle: "Holistic Improvement (WIP)",
          images: [
            getImg('naga-wip-1'), getImg('naga-wip-2'), getImg('naga-wip-3'),
            getImg('naga-wip-4'), getImg('naga-wip-5'), getImg('naga-wip-6')
          ]
        },
        {
          title: "The Dream",
          subtitle: "Nurturing Environment (After)",
          images: [getImg('naga-after-1'), getImg('naga-after-2'), getImg('naga-after-3')]
        }
      ]
    }
  ];

  return (
    <section id="impact" className="py-28 bg-slate-50 relative">
      <div className="container mx-auto px-8 max-w-7xl">
        {/* Header Section */}
        <div className="max-w-4xl mb-20 space-y-8">
          <div className="flex items-center gap-4 text-primary mb-6">
            <MapPin size={24} className="text-accent" />
            <span className="text-sm font-black uppercase tracking-[0.3em]">Institutional Transformation</span>
          </div>
          <h3 className="font-headline text-5xl md:text-7xl font-bold text-primary italic leading-tight">Timeline of Transformation</h3>
          <p className="text-2xl text-slate-500 font-light leading-relaxed">
            Witness our commitment to excellence through the exhaustive journey of school restoration. From infrastructure to learning resources, see the tangible impact across our pilot projects.
          </p>
        </div>

        {/* Quick Jump Navigation - "The Toggles" */}
        <div className="sticky top-24 z-20 mb-16 py-4 flex flex-wrap gap-4 items-center bg-slate-50/80 backdrop-blur-md border-y border-slate-200 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-4 shrink-0">Jump to School:</span>
          {schools.map(school => (
            <Link 
              key={school.id} 
              href={`#${school.id}`}
              className="px-6 py-2 rounded-full bg-white border border-slate-200 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm shrink-0 flex items-center gap-2 group"
            >
              {school.name}
              <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </Link>
          ))}
        </div>

        {/* Sequential School Narratives - "The Scrolling Journey" */}
        <div className="space-y-40">
          {schools.map(school => (
            <div key={school.id} id={school.id} className="scroll-mt-48">
              <div className="mb-16">
                <div className="inline-flex items-center gap-3 px-4 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary mb-6">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest">Pilot Project Phase</span>
                </div>
                <h4 className="font-headline text-4xl md:text-6xl font-bold text-secondary mb-8">{school.name}</h4>
                <div className="w-24 h-1 bg-accent rounded-full"></div>
              </div>

              <div className="space-y-32">
                {school.sections.map((section, idx) => (
                  <div key={idx} className="space-y-12">
                    <div className="border-l-4 border-accent pl-8">
                      <h5 className="text-[12px] font-black text-accent uppercase tracking-[0.4em] mb-2">{section.title}</h5>
                      <h6 className="font-headline text-3xl font-bold text-secondary">{section.subtitle}</h6>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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

              {/* Decorative separator between schools */}
              {school.id !== schools[schools.length - 1].id && (
                <div className="mt-40 flex items-center justify-center">
                  <div className="h-px flex-1 bg-slate-200"></div>
                  <div className="mx-10 w-3 h-3 rounded-full border-2 border-slate-200"></div>
                  <div className="h-px flex-1 bg-slate-200"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
