
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { LayoutGrid, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function ImpactGallery() {
  const getImg = (id: string) => PlaceHolderImages.find(img => img.id === id);

  const schools = [
    {
      id: "halegere",
      name: "Halegere Village School",
      sections: [
        {
          title: "The Reality",
          subtitle: "Before Revathi Kamath's Arrival",
          images: [
            getImg('halegeri-before-1'), 
            getImg('halegeri-before-2'), 
            getImg('halegeri-before-3'),
            getImg('halegeri-before-4'),
            getImg('halegeri-before-5'),
            getImg('halegeri-before-6')
          ]
        },
        {
          title: "The Journey",
          subtitle: "School Restoration work in progress",
          images: [
            getImg('halegeri-wip-1'), getImg('halegeri-wip-2'), getImg('halegeri-wip-3'),
            getImg('halegeri-wip-4'), getImg('halegeri-wip-5'), getImg('halegeri-wip-6'),
            getImg('halegeri-wip-7'), getImg('halegeri-wip-8'), getImg('halegeri-wip-9')
          ]
        },
        {
          title: "The Dream",
          subtitle: "After Successful Restoration",
          images: [
            getImg('halegeri-after-1'), getImg('halegeri-after-2'), getImg('halegeri-after-3'),
            getImg('halegeri-after-4'), getImg('halegeri-after-5'), getImg('halegeri-after-6'),
            getImg('halegeri-after-7'), getImg('halegeri-after-8'), getImg('halegeri-after-9')
          ]
        }
      ]
    },
    {
      id: "bessegarhalli",
      name: "Bessegarhalli Village School",
      sections: [
        {
          title: "The Reality",
          subtitle: "Before Revathi Kamath's Arrival",
          images: [getImg('besse-before-1'), getImg('besse-before-2'), getImg('besse-before-3')]
        },
        {
          title: "The Journey",
          subtitle: "School Restoration work in progress",
          images: [
            getImg('besse-wip-1'), getImg('besse-wip-2'), getImg('besse-wip-3'),
            getImg('besse-wip-4'), getImg('besse-wip-5'), getImg('besse-wip-6')
          ]
        },
        {
          title: "The Dream",
          subtitle: "After Successful Restoration",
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
          subtitle: "Before Revathi Kamath's Arrival",
          images: [getImg('naga-before-1'), getImg('naga-before-2'), getImg('naga-before-3')]
        },
        {
          title: "The Journey",
          subtitle: "School Restoration work in progress",
          images: [
            getImg('naga-wip-1'), getImg('naga-wip-2'), getImg('naga-wip-3'),
            getImg('naga-wip-4'), getImg('naga-wip-5'), getImg('naga-wip-6')
          ]
        },
        {
          title: "The Dream",
          subtitle: "After Successful Restoration",
          images: [getImg('naga-after-1'), getImg('naga-after-2'), getImg('naga-after-3')]
        }
      ]
    }
  ];

  return (
    <section id="impact" className="py-16 md:py-28 bg-slate-50 relative scroll-mt-20">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="max-w-4xl mb-12 md:mb-20 space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="flex items-center gap-3 text-primary mb-4 md:mb-6">
            <LayoutGrid size={20} className="text-accent md:w-6 md:h-6" />
            <span className="text-xs md:text-sm font-black uppercase tracking-[0.3em]">Timeline of Transformation</span>
          </div>
          <h3 className="font-headline text-4xl md:text-7xl font-bold text-primary italic leading-tight">Project Visual Records</h3>
          <p className="text-lg md:text-2xl text-slate-500 font-light leading-relaxed">
            Witness the exhaustive journey of our school restoration pilots. Use the quick-jump tabs below to explore locations.
          </p>
        </div>

        <div className="sticky top-[72px] md:top-24 z-20 mb-12 md:mb-16 py-4 md:py-6 flex flex-wrap gap-3 items-center bg-slate-50/95 backdrop-blur-lg border-y border-slate-200 overflow-x-auto no-scrollbar shadow-sm">
          <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 mr-2 shrink-0">Jump to:</span>
          {schools.map(school => (
            <Link 
              key={school.id} 
              href={`#${school.id}`}
              className="px-5 py-2 md:px-8 md:py-3 rounded-full bg-white border border-slate-200 text-[9px] md:text-[11px] font-black uppercase tracking-widest text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm shrink-0 flex items-center gap-2 group"
            >
              {school.name}
              <ArrowRight size={12} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all md:w-[14px] md:h-[14px]" />
            </Link>
          ))}
        </div>

        <div className="space-y-24 md:space-y-40">
          {schools.map(school => (
            <div key={school.id} id={school.id} className="scroll-mt-48 md:scroll-mt-60">
              <div className="mb-12 md:mb-20 space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                  <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em]">Pilot Program site</span>
                </div>
                <h4 className="font-headline text-3xl md:text-6xl font-bold text-secondary">{school.name}</h4>
                <div className="w-24 md:w-32 h-1 md:h-1.5 bg-accent rounded-full"></div>
              </div>

              <div className="space-y-20 md:space-y-32">
                {school.sections.map((section, idx) => (
                  <div key={idx} className="space-y-8 md:space-y-12">
                    <div className="border-l-4 border-accent pl-6 md:pl-8">
                      <h5 className="text-[10px] md:text-[12px] font-black text-accent uppercase tracking-[0.4em] mb-1 md:mb-2">{section.title}</h5>
                      <h6 className="font-headline text-2xl md:text-3xl font-bold text-secondary leading-tight">{section.subtitle}</h6>
                    </div>

                    <div className="grid gap-6 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                      {section.images.map((img, i) => (
                        <div key={i} className="group relative aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg border border-white bg-slate-100 transition-all duration-700 hover:shadow-2xl hover:-translate-y-2">
                          {img?.imageUrl ? (
                            <Image 
                              src={img.imageUrl}
                              alt={img.description}
                              fill
                              className="object-cover transition-transform duration-1000 group-hover:scale-110"
                              data-ai-hint={img.imageHint}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100 border-2 border-dashed border-slate-200 rounded-2xl md:rounded-3xl p-6 text-center">
                              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest opacity-60">Documentation Pending</span>
                            </div>
                          )}
                          {img?.imageUrl && (
                            <>
                              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent md:opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                              <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 md:translate-y-6 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                <p className="text-[9px] md:text-[10px] font-black text-white uppercase tracking-[0.2em]">{img?.description}</p>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {school.id !== schools[schools.length - 1].id && (
                <div className="mt-24 md:mt-48 flex items-center justify-center">
                  <div className="h-px flex-1 bg-slate-200"></div>
                  <div className="mx-6 md:mx-12 flex gap-3 md:gap-4">
                    <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-slate-200"></div>
                    <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-accent"></div>
                    <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-slate-200"></div>
                  </div>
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
