
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Monitor } from 'lucide-react';

export function VisionaryStory() {
  const legacyImg = PlaceHolderImages.find(img => img.id === 'visionary-legacy-image');
  const etmImg = PlaceHolderImages.find(img => img.id === 'etm-lab');

  return (
    <section id="story" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 md:px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 md:gap-24 items-start">
          {/* Text content - Adjusted from col-span-8 to col-span-7 */}
          <div className="lg:col-span-7 space-y-8 md:space-y-10 pt-4 md:pt-10">
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em]">The Inspiration</h2>
              <h3 className="font-headline text-3xl md:text-5xl font-bold text-primary leading-tight">
                About Me / <br className="hidden md:block" /> Revathi Kamath
              </h3>
            </div>
            
            <div className="space-y-6 text-sm md:text-lg text-slate-600 font-light leading-relaxed">
              <p className="first-letter:text-5xl md:first-letter:text-7xl first-letter:font-headline first-letter:text-primary first-letter:mr-2 md:first-letter:mr-3 first-letter:float-left first-letter:leading-none">
                For the past six years, I have been dedicated to transforming rural education by improving learning environments and creating better opportunities for students in aided and government schools across Karnataka.
              </p>
              <p>
                Believing that quality education is the foundation of a stronger society, my focus has been on upgrading school infrastructure through the construction of toilets, improved sanitation facilities, classroom repairs, clean drinking water systems, playground development, and the provision of sports equipment.
              </p>

              <p>
                Recognizing the importance of technology in modern learning, I have introduced computer education, digital classrooms, STEM laboratories, and <strong>ETM (Education Technology Matters)</strong> labs, ensuring that rural students have access to the same educational tools and opportunities available in urban areas.
              </p>
              
              <div className="bg-primary text-white p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <p className="italic text-lg md:text-2xl relative z-10 font-headline leading-relaxed">
                  "Every child deserves access to quality education, regardless of where they are born. We bridge the gap with knowledge, skills, and confidence."
                </p>
                <div className="mt-6 pt-4 border-t border-white/20">
                  <div className="flex items-center gap-4">
                    <div className="h-px w-8 bg-accent"></div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Smt. Revathi Kamath</span>
                      <span className="text-[8px] font-medium uppercase tracking-[0.15em] text-accent/70 mt-1">Philanthropist, Environmentalist & Entrepreneur</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-xs md:text-sm opacity-80 pt-4">
                  Supported by the 14-year legacy of the <strong>Billion Hopes Trust</strong> and the visionary leadership shared with Nithin and Nikhil Kamath (Zerodha), we continue to build a promise of educational excellence.
                </p>
              </div>
            </div>
          </div>

          {/* Image content - Increased from col-span-4 to col-span-5 (approx 30% wider relative to total layout) */}
          <div className="lg:col-span-5 relative group lg:pt-32 transition-transform duration-700 space-y-8 md:space-y-12">
            <div className="relative">
              <div className="absolute -inset-3 md:-inset-4 border border-slate-100 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 -z-10 rounded-xl transition-transform duration-500 group-hover:translate-x-3 group-hover:translate-y-3"></div>
              
              <div className="w-full relative rounded-xl overflow-hidden shadow-xl border-[6px] md:border-[10px] border-white bg-slate-100 aspect-[1600/983]">
                {legacyImg && (
                  <Image 
                    src={legacyImg.imageUrl} 
                    alt={legacyImg.description} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    data-ai-hint={legacyImg.imageHint}
                  />
                )}
              </div>

              <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 bg-accent text-white p-4 md:p-6 shadow-xl max-w-[160px] md:max-w-[220px] rounded-2xl z-20">
                 <p className="text-[7px] md:text-[8px] font-black uppercase tracking-widest mb-1 md:mb-1.5">Our Goal for 2027</p>
                 <p className="text-xs md:text-base font-light opacity-90 leading-tight">Empower <span className="font-bold text-white underline decoration-white/30 underline-offset-4">1 Lakh Students</span> globally.</p>
              </div>
            </div>

            <div className="relative pt-6 md:pt-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 md:border-4 border-white aspect-[3/2] bg-slate-50 group/etm">
                {etmImg && (
                  <Image 
                    src={etmImg.imageUrl}
                    alt={etmImg.description}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/etm:scale-105"
                    data-ai-hint={etmImg.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent md:opacity-0 group-hover/etm:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white md:opacity-0 group-hover/etm:opacity-100 transition-opacity">
                  <div className="flex items-center gap-2">
                    <Monitor className="w-3.5 h-3.5 text-accent" />
                    <span className="text-[7px] md:text-[8px] font-black uppercase tracking-widest">ETM Lab Initiative</span>
                  </div>
                </div>
              </div>
              <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg md:rounded-xl shadow-md flex items-center justify-center text-primary z-10 border border-slate-100">
                <Monitor className="w-4 h-4 md:w-5 md:h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
