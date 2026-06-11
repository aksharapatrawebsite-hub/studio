"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Monitor } from 'lucide-react';

export function VisionaryStory() {
  const legacyImg = PlaceHolderImages.find(img => img.id === 'visionary-legacy-image');
  const etmImg = PlaceHolderImages.find(img => img.id === 'etm-lab');

  return (
    <section id="story" className="py-16 md:py-32 bg-white relative overflow-hidden">
      {/* Aesthetic skew - Desktop only */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2 pointer-events-none hidden md:block"></div>
      
      <div className="container mx-auto px-4 sm:px-8 relative z-10 max-w-7xl text-center md:text-left">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-24 items-start">
          {/* Narrative Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-10 pt-4 md:pt-10">
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-[10px] md:text-xs font-bold text-accent uppercase tracking-[0.5em]">The Inspiration</h2>
              <h3 className="font-headline text-3xl sm:text-5xl md:text-6xl font-bold text-primary leading-tight">
                About Me
              </h3>
            </div>
            
            <div className="space-y-6 md:space-y-8 text-base sm:text-lg md:text-xl text-slate-600 font-light leading-relaxed">
              <p>
                <span className="text-3xl sm:text-4xl md:text-5xl font-headline text-primary block md:inline mb-2 md:mb-0 mr-2 md:mr-3 leading-tight">
                  For the past six years,
                </span>
                I have dedicated my time and resources to improving the lives of children studying in rural schools across Karnataka.
              </p>
              
              <p>
                I believe that every child deserves access to quality education, regardless of where they are born. My work has focused on bringing quality teachers into rural schools, strengthening educational foundations, improving sanitation facilities, restoring classrooms, providing clean drinking water, creating better learning spaces, and supporting the overall well-being of students.
              </p>

              <p>
                As technology continues to shape our world, I have also worked to introduce computer education, digital classrooms, and <strong>ETM (Education Technology Matters)</strong> labs, ensuring that rural children have access to the same learning opportunities available to students in urban areas.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-accent p-6 md:p-10 rounded-r-2xl text-center md:text-left mx-auto md:mx-0 max-w-2xl">
                <p className="text-primary italic font-headline text-lg md:text-2xl leading-relaxed">
                  "Education is more than academics. It builds confidence, creates opportunities, and empowers children to shape their own future."
                </p>
              </div>

              <p>
                Through <strong>Akshara Patra</strong>, our goal is to create learning environments where every child can grow with dignity, confidence, and hope.
              </p>

              <div className="pt-4 md:pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
                <div className="hidden md:block h-px w-12 bg-accent"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-accent">Smt. Revathi Kamath</span>
                  <span className="text-[8px] md:text-[10px] font-medium uppercase tracking-[0.15em] text-accent/70 mt-1">Philanthropist, Environmentalist & Landscaper</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Showcase Area */}
          <div className="lg:col-span-5 relative mt-12 lg:mt-32 space-y-8 md:space-y-16">
            <div className="relative group">
              <div className="absolute -inset-3 md:-inset-6 border border-slate-100 translate-x-3 translate-y-3 sm:translate-x-6 sm:translate-y-6 -z-10 rounded-2xl transition-transform duration-500 hidden md:block"></div>
              
              <div className="w-full relative rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl border-[6px] md:border-[12px] border-white bg-slate-100 aspect-[4/3] md:aspect-[1600/1200]">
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

              <div className="absolute -bottom-4 -right-2 md:-bottom-12 md:-right-12 bg-accent text-white p-5 md:p-10 shadow-2xl max-w-[150px] sm:max-w-[280px] rounded-2xl md:rounded-[2.5rem] z-20 text-center">
                 <p className="text-[7px] md:text-[11px] font-black uppercase tracking-[0.2em] mb-1 md:mb-3">Our Goal for 2027</p>
                 <p className="text-xs sm:text-lg md:text-2xl font-light opacity-95 leading-tight">Empower <span className="font-bold text-white underline decoration-white/30 underline-offset-4">1 Lakh Students</span> globally.</p>
              </div>
            </div>

            <div className="relative pt-4 sm:pt-16 animate-in fade-in slide-in-from-bottom duration-1000 delay-300 mx-auto max-w-[400px] lg:max-w-none">
              <div className="relative rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-xl border-2 md:border-8 border-white aspect-[3/2] bg-slate-50 group/etm">
                {etmImg && (
                  <Image 
                    src={etmImg.imageUrl}
                    alt={etmImg.description}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/etm:scale-105"
                    data-ai-hint={etmImg.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover/etm:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white opacity-0 group-hover/etm:opacity-100 transition-opacity text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3">
                    <Monitor className="w-4 h-4 md:w-6 md:h-6 text-accent" />
                    <span className="text-[9px] md:text-xs font-black uppercase tracking-[0.2em]">ETM Lab Initiative</span>
                  </div>
                </div>
              </div>
              <div className="absolute -top-3 -left-3 md:-top-6 md:-left-6 w-10 h-10 md:w-16 md:h-16 bg-white rounded-xl md:rounded-3xl shadow-2xl flex items-center justify-center text-primary z-10 border border-slate-100">
                <Monitor className="w-5 h-5 md:w-8 md:h-8 text-accent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
