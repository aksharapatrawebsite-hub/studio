
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function VisionaryStory() {
  const revathiImg = PlaceHolderImages.find(img => img.id === 'revathi-kamath');

  return (
    <section id="story" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em]">The Inspiration</h2>
              <h3 className="font-headline text-3xl md:text-5xl font-bold text-primary leading-tight">
                My Life's <br/> Commitment
              </h3>
            </div>
            
            <div className="space-y-6 text-base md:text-lg text-slate-600 font-light leading-relaxed">
              <p className="first-letter:text-7xl first-letter:font-headline first-letter:text-primary first-letter:mr-3 first-letter:float-left first-letter:leading-none">
                The inspiration behind Akshara-Patra comes from my lifelong dedication to social upliftment, sustainable living, and the restoration of Mother Earth. Through decades of community-centered work, I have consistently championed the values of dignity and compassionate nation-building.
              </p>
              <p>
                As the mother of Nithin and Nikhil Kamath (Zerodha), I have seen how visionary leadership can transform intent into impact. Supported by the 14-year legacy of the <strong>Billion Hopes Philanthropic Fund (BHPF)</strong>, we are building more than a project—we are building a promise.
              </p>
              <div className="bg-primary text-white p-8 md:p-10 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <p className="italic text-xl md:text-2xl relative z-10 font-headline leading-relaxed">
                  "Akshara-Patra transforms rural children's lives through sustained support and can empower a child, uplift a family, and help build an educated nation."
                </p>
                <div className="mt-6 pt-4 border-t border-white/20 flex items-center gap-4">
                  <div className="h-px w-8 bg-accent"></div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-accent">Smt. Revathi Kamath</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 border border-slate-100 translate-x-6 translate-y-6 -z-10 rounded-xl transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"></div>
            <div className="relative rounded-xl overflow-hidden shadow-xl aspect-[1600/983] bg-slate-100 border-[8px] md:border-[12px] border-white">
              {revathiImg && revathiImg.imageUrl && (
                <Image 
                  src={revathiImg.imageUrl} 
                  alt={revathiImg.description} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint={revathiImg.imageHint}
                />
              )}
            </div>
            <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-accent text-white p-6 md:p-8 shadow-xl max-w-[240px] md:max-w-xs rounded-2xl">
               <p className="text-[9px] font-black uppercase tracking-widest mb-2">Our Goal for 2027</p>
               <p className="text-base md:text-lg font-light opacity-90 leading-tight">To empower <span className="font-bold text-white underline decoration-white/30 underline-offset-4">1 Lakh Students</span> globally through quality education.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
