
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
      <div className="container mx-auto px-4 md:px-8 max-w-[1600px]">
        <div className="max-w-4xl mb-8 md:mb-16 space-y-4 md:space-y-6 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="flex items-center gap-2 md:gap-3 text-primary mb-2 md:mb-4">
            <LayoutGrid size={18} className="text-accent md:w-6 md:h-6" />
            <span className="text-[10px] md:text-sm font-black uppercase tracking-[0.3em]">Timeline of Transformation</span>
          </div>
          <h3 className="font-headline text-3xl md:text-6xl font-bold text-primary italic leading-tight">Project Visual Records</h3>
          <p className="text-base md:text-xl text-slate-500 font-light leading-relaxed">
            Witness the exhaustive journey of our school restoration pilots. 6 images per row display for optimized documentation review.
          </p>
        </div>

        <div className="sticky top-[60px] md:top-24 z-20 mb-8 md:mb-12 py-3 md:py-4 flex flex-wrap gap-2 md:gap-3 items-center bg-slate-50/95 backdrop-blur-lg border-y border-slate-200 overflow-x-auto no-scrollbar shadow-sm -mx-4 px-4 md:mx-0 md:px-0">
          <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-400 mr-2 shrink-0">Jump to:</span>
          {schools.map(school => (
            <Link 
              key={school.id} 
              href={`#${school.id}`}
              className="px-3 py-1.5 md:px-6 md:py-2.5 rounded-full bg-white border border-slate-200 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm shrink-0 flex items-center gap-1.5 group"
            >
              {school.name}
              <ArrowRight size={10} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all md:w-[12px] md:h-[12px]" />
            </Link>
          ))}
        </div>

        <div className="space-y-12 md:space-y-24">
          {schools.map((school, idx) => (
            <div key={school.id} id={school.id} className="scroll-mt-40 md:scroll-mt-48">
              <div className="mb-6 md:mb-10 space-y-2">
                <h4 className="font-headline text-2xl md:text-4xl font-bold text-secondary">{school.name}</h4>
                <div className="w-12 md:w-20 h-1 bg-accent rounded-full"></div>
              </div>

              {school.type === 'categorized' ? (
                <div className="space-y-10 md:space-y-16">
                  {school.sections?.map((section, sIdx) => (
                    <div key={sIdx} className="space-y-4 md:space-y-6">
                      <div className="border-l-4 border-accent pl-3 md:pl-4">
                        <h5 className="text-[8px] md:text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-0.5 md:mb-1">{section.title}</h5>
                        <h6 className="font-headline text-lg md:text-2xl font-bold text-secondary leading-tight">{section.subtitle}</h6>
                      </div>

                      <div className="grid gap-2 md:gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                        {section.images.map((img, i) => (
                          <ImageCard key={i} img={img} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-2 md:gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                  {school.images?.map((img, i) => (
                    <ImageCard key={i} img={img} />
                  ))}
                </div>
              )}

              {idx !== schools.length - 1 && (
                <div className="mt-12 md:mt-24 flex items-center justify-center opacity-30">
                  <div className="h-px flex-1 bg-slate-300"></div>
                  <div className="mx-4 md:mx-8 flex gap-2 md:gap-3">
                    <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-slate-300"></div>
                    <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-accent"></div>
                    <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-slate-300"></div>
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
    <div className="group relative aspect-square rounded-lg md:rounded-xl overflow-hidden shadow-sm border border-white bg-slate-100 transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
      {img?.imageUrl ? (
        <Image 
          src={img.imageUrl}
          alt={img.description || "School documentation"}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          data-ai-hint={img.imageHint}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100 border border-dashed border-slate-200 rounded-lg p-2 text-center">
          <span className="text-[7px] font-black uppercase tracking-widest opacity-60">Pending</span>
        </div>
      )}
      {img?.imageUrl && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
          <div className="absolute bottom-2 left-2 right-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
            <p className="text-[7px] font-bold text-white uppercase tracking-wider line-clamp-2">{img?.description}</p>
          </div>
        </>
      )}
    </div>
  );
}
