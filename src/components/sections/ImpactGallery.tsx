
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
            getImg('halegeri-before-6'),
            getImg('halegeri-before-1'), // placeholder for 4x2
            getImg('halegeri-before-2')  // placeholder for 4x2
          ]
        },
        {
          title: "The Journey",
          subtitle: "School Restoration work in progress",
          images: [
            getImg('halegeri-wip-1'), getImg('halegeri-wip-2'), getImg('halegeri-wip-3'),
            getImg('halegeri-wip-4'), getImg('halegeri-wip-5'), getImg('halegeri-wip-6'),
            getImg('halegeri-wip-7'), getImg('halegeri-wip-8')
          ]
        },
        {
          title: "The Dream",
          subtitle: "After Successful Restoration",
          images: [
            getImg('halegeri-after-1'), getImg('halegeri-after-2'), getImg('halegeri-after-3'),
            getImg('halegeri-after-4'), getImg('halegeri-after-5'), getImg('halegeri-after-6'),
            getImg('halegeri-after-7'), getImg('halegeri-after-8')
          ]
        }
      ]
    },
    {
      id: "besagarahalli",
      name: "Besagara Halli Village School",
      type: "flat",
      images: [
        getImg('besse-1'), getImg('besse-2'), getImg('besse-3'),
        getImg('besse-4'), getImg('besse-5'), getImg('besse-6'),
        getImg('besse-7'), getImg('besse-8')
      ]
    },
    {
      id: "naganayakanahalli",
      name: "Naganayakanahalli Village School",
      type: "flat",
      images: [
        getImg('naga-1'), getImg('naga-2'), getImg('naga-3'), getImg('naga-4')
      ]
    }
  ];

  return (
    <section id="impact" className="py-12 md:py-28 bg-slate-50 relative scroll-mt-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="max-w-4xl mb-10 md:mb-16 space-y-4 md:space-y-6 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="flex items-center gap-3 text-primary mb-2 md:mb-4">
            <LayoutGrid size={20} className="text-accent md:w-6 md:h-6" />
            <span className="text-[10px] md:text-sm font-black uppercase tracking-[0.3em]">Timeline of Transformation</span>
          </div>
          <h3 className="font-headline text-3xl sm:text-4xl md:text-6xl font-bold text-primary italic leading-tight">Project Visual Records</h3>
        </div>

        {/* Improved Sticky Sub-Navigation for Mobile */}
        <div className="sticky top-[56px] xs:top-[60px] md:top-24 z-20 mb-8 md:mb-12 py-3 md:py-4 flex flex-wrap gap-2 md:gap-3 items-center bg-slate-50/95 backdrop-blur-lg border-y border-slate-200 overflow-x-auto no-scrollbar shadow-sm -mx-4 px-4 md:mx-0 md:px-0">
          <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-400 mr-2 shrink-0">Jump to:</span>
          {schools.map(school => (
            <Link 
              key={school.id} 
              href={`#${school.id}`}
              className="px-4 py-2 md:px-6 md:py-2.5 rounded-full bg-white border border-slate-200 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm shrink-0 flex items-center gap-2 group"
            >
              <span className="truncate max-w-[120px] md:max-w-none">{school.name}</span>
              <ArrowRight size={10} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all md:w-[12px] md:h-[12px]" />
            </Link>
          ))}
        </div>

        <div className="space-y-16 md:space-y-24">
          {schools.map((school, idx) => (
            <div key={school.id} id={school.id} className="scroll-mt-44 md:scroll-mt-48">
              <div className="mb-8 md:mb-10 space-y-2">
                <h4 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-secondary leading-tight">{school.name}</h4>
                <div className="w-16 md:w-20 h-1.5 bg-accent rounded-full"></div>
              </div>

              {school.type === 'categorized' ? (
                <div className="space-y-12 md:space-y-16">
                  {school.sections?.map((section, sIdx) => (
                    <div key={sIdx} className="space-y-6 md:space-y-8">
                      <div className="border-l-4 border-accent pl-4">
                        <h5 className="text-[9px] md:text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-1">{section.title}</h5>
                        <h6 className="font-headline text-lg sm:text-xl md:text-2xl font-bold text-secondary leading-tight">{section.subtitle}</h6>
                      </div>

                      <div className="grid gap-3 md:gap-4 grid-cols-2 md:grid-cols-4">
                        {section.images.slice(0, 8).map((img, i) => (
                          <ImageCard key={i} img={img} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-3 md:gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
                  {school.images?.map((img, i) => (
                    <ImageCard key={i} img={img} />
                  ))}
                </div>
              )}

              {idx !== schools.length - 1 && (
                <div className="mt-16 md:mt-24 flex items-center justify-center opacity-30">
                  <div className="h-px flex-1 bg-slate-300"></div>
                  <div className="mx-6 md:mx-10 flex gap-2 md:gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                  </div>
                  <div className="h-px flex-1 bg-slate-300"></div>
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
    <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-white bg-slate-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
      {img?.imageUrl ? (
        <Image 
          src={img.imageUrl}
          alt={img.description || "School documentation"}
          fill
          className="object-cover transition-transform duration-700 md:group-hover:scale-110"
          data-ai-hint={img.imageHint}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100 border border-dashed border-slate-200 rounded-2xl p-4 text-center">
          <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest opacity-60">Visual Pending</span>
        </div>
      )}
      {img?.imageUrl && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent opacity-0 sm:group-hover:opacity-100 transition-all duration-300"></div>
          <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300 delay-75">
            <p className="text-[9px] font-bold text-white uppercase tracking-wider line-clamp-2 leading-relaxed">{img?.description}</p>
          </div>
        </>
      )}
    </div>
  );
}
