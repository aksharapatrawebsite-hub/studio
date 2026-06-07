
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function VisionaryStory() {
  const revathiImg = PlaceHolderImages.find(img => img.id === 'revathi-kamath');

  return (
    <section id="story" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-[12px] font-bold text-accent uppercase tracking-[0.5em]">The Inspiration</h2>
              <h3 className="font-headline text-4xl md:text-6xl font-bold text-primary leading-tight">
                My Life's <br/> Commitment
              </h3>
            </div>
            
            <div className="space-y-8 text-lg text-slate-600 font-light leading-relaxed">
              <p className="first-letter:text-8xl first-letter:font-headline first-letter:text-primary first-letter:mr-4 first-letter:float-left first-letter:leading-none">
                The inspiration behind Akshara-Patra comes from my lifelong dedication to social upliftment, sustainable living, and the restoration of Mother Earth. Through decades of community-centered work, I have consistently championed the values of dignity and compassionate nation-building.
              </p>
              <p>
                As the mother of Nithin and Nikhil Kamath (Zerodha), I have seen how visionary leadership can transform intent into impact. Supported by the 14-year legacy of the <strong>Billion Hopes Philanthropic Fund (BHPF)</strong>, we are building more than a project—we are building a promise.
              </p>
              <div className="bg-primary text-white p-12 rounded-3xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <p className="italic text-2xl relative z-10 font-headline leading-relaxed">
                  "Akshara-Patra transforms rural children's lives through sustained support and can empower a child, uplift a family, and help build an educated nation."
                </p>
                <div className="mt-8 pt-6 border-t border-white/20 flex items-center gap-5">
                  <div className="h-px w-10 bg-accent"></div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-accent">Smt. Revathi Kamath</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 border border-slate-100 translate-x-10 translate-y-10 -z-10 rounded-xl"></div>
            <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-[4/5] bg-slate-100 group border-[16px] border-white">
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
            <div className="absolute -bottom-10 -right-10 bg-accent text-white p-10 shadow-2xl max-w-xs rounded-2xl">
               <p className="text-[11px] font-black uppercase tracking-widest mb-3">Our Goal for 2027</p>
               <p className="text-lg font-light opacity-90 leading-snug">To empower <span className="font-bold text-white underline decoration-white/30 underline-offset-4">1 Lakh Students</span> globally through quality education.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
