import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function About() {
  const revathiImg = PlaceHolderImages.find(img => img.id === 'revathi-kamath');

  return (
    <section id="story" className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-xs font-bold text-accent uppercase tracking-[0.5em]">The Visionary Voice</h2>
              <h3 className="font-headline text-5xl md:text-6xl font-bold text-primary leading-tight">
                A Champion of <br/> Social Upliftment
              </h3>
            </div>
            
            <div className="space-y-8 text-lg text-slate-600 font-light leading-relaxed text-center md:text-left">
              <p className="first-letter:text-7xl first-letter:font-headline first-letter:text-primary first-letter:mr-3 first-letter:float-left">
                The inspiration behind this movement is <strong>Smt. Revathi Kamath</strong>, a philanthropist, environmentalist, and renowned landscaper, whose lifelong commitment to sustainable living and education guides our mission.
              </p>
              <p>
                Smt. Revathi Kamath, the proud mother of <strong>Nithin and Nikhil Kamath (Zerodha)</strong>, has transformed personal philanthropy into a scalable framework for excellence, supported by the 14-year legacy of the <strong>AarogyaSeva Foundation</strong>.
              </p>
              <div className="bg-slate-50 border-l-4 border-accent p-10 shadow-sm relative mx-auto md:mx-0 max-w-xl">
                <span className="absolute top-4 left-4 text-6xl text-accent/10 font-headline">"</span>
                <p className="italic text-primary text-xl relative z-10 font-headline">
                  Akshara-Patra is an initiative designed to transform rural lives through sustained support, empowering a child, uplifting a family, and building an educated nation.
                </p>
              </div>
              <p>
                We aim to bridge the gap between intent and impact through rigorous accountability and holistic child development. One child. One family. One generation at a time.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 border-2 border-slate-100 translate-x-8 translate-y-8 -z-10"></div>
            <div className="relative rounded-sm overflow-hidden shadow-2xl aspect-[4/5] bg-slate-100 group">
              {revathiImg && (
                <Image 
                  src={revathiImg.imageUrl} 
                  alt={revathiImg.description} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint={revathiImg.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-primary/10"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-white p-8 shadow-xl max-w-xs">
               <p className="text-sm font-bold uppercase tracking-widest mb-1">Smt. Revathi Kamath</p>
               <p className="text-[9px] font-medium uppercase tracking-wider opacity-80 mb-3 border-b border-white/20 pb-2">Philanthropist, Environmentalist & Renowned Landscaper</p>
               <p className="text-xs font-light opacity-80 leading-loose">Leading the mission to reach 1 Million students by 2027.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
