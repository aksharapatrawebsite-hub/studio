
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function VisionaryStory() {
  const revathiImg = PlaceHolderImages.find(img => img.id === 'revathi-kamath');

  return (
    <section id="story" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-xs font-bold text-accent uppercase tracking-[0.5em]">The Inspiration</h2>
              <h3 className="font-headline text-5xl md:text-7xl font-bold text-primary leading-tight">
                My Life's <br/> Commitment
              </h3>
            </div>
            
            <div className="space-y-8 text-xl text-slate-600 font-light leading-relaxed">
              <p className="first-letter:text-8xl first-letter:font-headline first-letter:text-primary first-letter:mr-4 first-letter:float-left first-letter:leading-none">
                The inspiration behind Akshara-Patra comes from my lifelong dedication to social upliftment, sustainable living, and the restoration of Mother Earth. Through decades of community-centered work, I have consistently championed the values of dignity, ecology, and compassionate nation-building.
              </p>
              <p>
                As the mother of Nithin and Nikhil Kamath (Zerodha), I have seen how visionary leadership can transform intent into impact. Supported by the 14-year legacy of the <strong>Billion Hopes Philanthropic Fund (BHPF)</strong>, we are building more than a project—we are building a promise.
              </p>
              <div className="bg-primary text-white p-12 rounded-[2rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <p className="italic text-2xl relative z-10 font-headline leading-relaxed">
                  "Akshara-Patra is an initiative designed to transform rural lives through sustained support, empowering a child, uplifting a family, and building an educated nation."
                </p>
                <div className="mt-8 pt-6 border-t border-white/20 flex items-center gap-4">
                  <div className="h-px w-8 bg-accent"></div>
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">Smt. Revathi Kamath</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 border-4 border-slate-100 translate-x-12 translate-y-12 -z-10 rounded-sm"></div>
            <div className="relative rounded-sm overflow-hidden shadow-2xl aspect-[4/5] bg-slate-100 group border-[20px] border-white">
              {revathiImg && revathiImg.imageUrl && (
                <Image 
                  src={revathiImg.imageUrl} 
                  alt={revathiImg.description} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint={revathiImg.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-700"></div>
            </div>
            <div className="absolute -bottom-10 -right-10 bg-accent text-white p-10 shadow-2xl max-w-xs rounded-xl">
               <p className="text-sm font-black uppercase tracking-widest mb-3">Our Goal for 2027</p>
               <p className="text-lg font-light opacity-90 leading-snug">To be a champion of education for <span className="font-bold text-white underline decoration-white/30 underline-offset-4">1 Lakh Students</span> globally.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
