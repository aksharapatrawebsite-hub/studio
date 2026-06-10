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
      <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-24 items-start">
          {/* Text content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-10 pt-4 md:pt-10 text-center md:text-left">
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em] mx-auto md:mx-0">The Inspiration</h2>
              <h3 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-primary leading-tight">
                About Me
              </h3>
            </div>
            
            <div className="space-y-6 text-base sm:text-lg text-slate-600 font-light leading-relaxed">
              <p>
                <span className="text-3xl sm:text-4xl md:text-5xl font-headline text-primary block md:inline mb-2 md:mb-0 mr-2 md:mr-3 leading-tight">
                  I am Revathi Kamath,
                </span>
                philanthropist, environmentalist, and renowned landscaper. For the past six years, I have been dedicated to transforming rural education by improving learning environments and creating better opportunities for students across Karnataka.
              </p>
              <p>
                Believing that quality education is the foundation of a stronger society, my focus has been on upgrading school infrastructure through the construction of toilets, improved sanitation facilities, classroom repairs, clean drinking water systems, and the provision of modern sports equipment.
              </p>

              <p>
                Recognizing the importance of technology in modern learning, I have introduced computer education, digital classrooms, and <strong>ETM (Education Technology Matters)</strong> labs, ensuring that rural students have access to the same educational tools available in urban areas.
              </p>
              
              <div className="bg-primary text-white p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-xl relative overflow-hidden text-center md:text-left mx-auto md:mx-0 max-w-2xl">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <p className="italic text-lg sm:text-xl md:text-2xl relative z-10 font-headline leading-relaxed">
                  "Every child deserves access to quality education, regardless of where they are born. We bridge the gap with knowledge, skills, and confidence."
                </p>
                <div className="mt-6 pt-4 border-t border-white/20">
                  <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
                    <div className="hidden md:block h-px w-8 bg-accent"></div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Smt. Revathi Kamath</span>
                      <span className="text-[8px] font-medium uppercase tracking-[0.15em] text-accent/70 mt-1">Philanthropist, Environmentalist & Landscaper</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 md:pt-6">
                <p className="text-xs sm:text-sm opacity-80 leading-relaxed italic border-l-0 md:border-l-2 border-slate-100 pl-0 md:pl-4 text-center md:text-left">
                  Guided by the vision of Smt. Revathi Kamath—renowned philanthropist, environmentalist, and landscaper—this initiative builds upon the strong 14-year legacy of the AarogyaSeva Foundation. She is also the proud mother of Nithin Kamath and Nikhil Kamath, founders of Zerodha.
                </p>
              </div>
            </div>
          </div>

          {/* Image content */}
          <div className="lg:col-span-5 relative group mt-10 lg:mt-32 transition-transform duration-700 space-y-8 md:space-y-12">
            <div className="relative">
              <div className="absolute -inset-3 md:-inset-4 border border-slate-100 translate-x-3 translate-y-3 sm:translate-x-6 sm:translate-y-6 -z-10 rounded-xl transition-transform duration-500"></div>
              
              <div className="w-full relative rounded-2xl overflow-hidden shadow-2xl border-[6px] md:border-[10px] border-white bg-slate-100 aspect-[4/3] sm:aspect-[1600/983]">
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

              <div className="absolute -bottom-4 -right-2 md:-bottom-8 md:-right-8 bg-accent text-white p-4 md:p-6 shadow-2xl max-w-[150px] sm:max-w-[220px] rounded-2xl z-20 text-center mx-auto md:mx-0">
                 <p className="text-[7px] md:text-[8px] font-black uppercase tracking-widest mb-1">Our Goal for 2027</p>
                 <p className="text-xs sm:text-base font-light opacity-90 leading-tight">Empower <span className="font-bold text-white underline decoration-white/30 underline-offset-4">1 Lakh Students</span> globally.</p>
              </div>
            </div>

            <div className="relative pt-4 sm:pt-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-300 mx-auto max-w-[400px] lg:max-w-none">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 md:border-4 border-white aspect-[3/2] bg-slate-50 group/etm">
                {etmImg && (
                  <Image 
                    src={etmImg.imageUrl}
                    alt={etmImg.description}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/etm:scale-105"
                    data-ai-hint={etmImg.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 sm:group-hover/etm:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 sm:group-hover/etm:opacity-100 transition-opacity text-center">
                  <div className="flex items-center justify-center gap-2">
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
