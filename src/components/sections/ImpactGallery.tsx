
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
      type: "categorized",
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
      type: "flat",
      images: [
        getImg('besse-before-1'), getImg('besse-before-2'), getImg('besse-before-3'),
        getImg('besse-wip-1'), getImg('besse-wip-2'), getImg('besse-wip-3'),
        getImg('besse-after-1'), getImg('besse-after-2'), getImg('besse-after-3')
      ]
    },
    {
      id: "naganayakanahalli",
      name: "Naganayakanahalli Village School",
      type: "flat",
      images: [
        getImg('naga-before-1'), getImg('naga-before-2'), getImg('naga-before-3'),
        getImg('naga-wip-1'), getImg('naga-wip-2'), getImg('naga-wip-3'),
        getImg('naga-after-1'), getImg('naga-after-2'), getImg('naga-after-3')
      ]
    }
  ];

  return (
    <section id="impact" className="py-12 md:py-28 bg-slate-50 relative scroll-mt-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="max-w-4xl mb-8 md:mb-20 space-y-4 md:space-y-8 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="flex items-center gap-2 md:gap-3 text-primary mb-2 md:mb-6">
            <LayoutGrid size={18} className="text-accent md:w-6 md:h-6" />
            <span className="text-[10px] md:text-sm font-black uppercase tracking-[0.3em]">Timeline of Transformation</span>
          </div>
          <h3 className="font-headline text-3xl md:text-7xl font-bold text-primary italic leading-tight">Project Visual Records</h3>
          <p className="text-base md:text-2xl text-slate-500 font-light leading-relaxed">
            Witness the exhaustive journey of our school restoration pilots. Use the quick-jump tabs below to explore locations.
          </p>
        </div>

        <div className="sticky top-[60px] md:top-24 z-20 mb-10 md:mb-16 py-3 md:py-6 flex flex-wrap gap-2 md:gap-3 items-center bg-slate-50/95 backdrop-blur-lg border-y border-slate-200 overflow-x-auto no-scrollbar shadow-sm -mx-4 px-4 md:mx-0 md:px-0">
          <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-400 mr-2 shrink-0">Jump to:</span>
          {schools.map(school => (
            <Link 
              key={school.id} 
              href={`#${school.id}`}
              className="px-3 py-1.5 md:px-8 md:py-3 rounded-full bg-white border border-slate-200 text-[8px] md:text-[11px] font-black uppercase tracking-widest text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm shrink-0 flex items-center gap-1.5 group"
            >
              {school.name}
              <ArrowRight size={10} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all md:w-[14px] md:h-[14px]" />
            </Link>
          ))}
        </div>

        <div className="space-y-16 md:space-y-40">
          {schools.map((school, idx) => (
            <div key={school.id} id={school.id} className="scroll-mt-40 md:scroll-mt-60">
              <div className="mb-8 md:mb-20 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div>
                  <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em]">Pilot Program site</span>
                </div>
                <h4 className="font-headline text-2xl md:text-6xl font-bold text-secondary">{school.name}</h4>
                <div className="w-16 md:w-32 h-1 md:h-1.5 bg-accent rounded-full"></div>
              </div>

              {school.type === 'categorized' ? (
                <div className="space-y-12 md:space-y-32">
                  {school.sections?.map((section, sIdx) => (
                    <div key={sIdx} className="space-y-6 md:space-y-12">
                      <div className="border-l-4 border-accent pl-4 md:pl-8">
                        <h5 className="text-[9px] md:text-[12px] font-black text-accent uppercase tracking-[0.4em] mb-1 md:mb-2">{section.title}</h5>
                        <h6 className="font-headline text-xl md:text-3xl font-bold text-secondary leading-tight">{section.subtitle}</h6>
                      </div>

                      <div className="grid gap-4 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        {section.images.map((img, i) => (
                          <ImageCard key={i} img={img} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-4 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {school.images?.map((img, i) => (
                    <ImageCard key={i} img={img} />
                  ))}
                </div>
              )}

              {idx !== schools.length - 1 && (
                <div className="mt-16 md:mt-48 flex items-center justify-center">
                  <div className="h-px flex-1 bg-slate-200"></div>
                  <div className="mx-4 md:mx-12 flex gap-2 md:gap-4">
                    <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-slate-200"></div>
                    <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-accent"></div>
                    <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-slate-200"></div>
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

function ImageCard({ img }: { img: any }) {
  return (
    <div className="group relative aspect-[4/3] rounded-xl md:rounded-3xl overflow-hidden shadow-md border border-white bg-slate-100 transition-all duration-700 hover:shadow-2xl hover:-translate-y-1 md:hover:-translate-y-2">
      {img?.imageUrl ? (
        <Image 
          src={img.imageUrl}
          alt={img.description || "School documentation"}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          data-ai-hint={img.imageHint}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100 border-2 border-dashed border-slate-200 rounded-xl md:rounded-3xl p-4 text-center">
          <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-60">Documentation Pending</span>
        </div>
      )}
      {img?.imageUrl && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
          <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 translate-y-0 md:translate-y-6 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
            <p className="text-[8px] md:text-[10px] font-black text-white uppercase tracking-[0.2em] line-clamp-1">{img?.description}</p>
          </div>
        </>
      )}
    </div>
  );
}
