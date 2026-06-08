
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export function Origins() {
  const whyImg = PlaceHolderImages.find(img => img.id === 'why-akshara-patra');

  return (
    <section id="origins" className="py-16 md:py-32 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://picsum.photos/seed/globe-pattern/1920/1080')] bg-cover"></div>
      
      <div className="container mx-auto px-6 md:px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 md:space-y-12 animate-in fade-in slide-in-from-left duration-700">
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-3xl md:text-7xl font-bold text-accent italic font-headline leading-tight">
                Why Akshara Patra?
              </h2>
            </div>

            <div className="space-y-6 md:space-y-8 text-base md:text-lg font-light leading-relaxed opacity-95">
              <p>
                Over the years, during our visits to rural schools, we have witnessed the difficult realities faced by thousands of children—lack of quality education, inadequate infrastructure, shortage of teachers, absence of libraries and laboratories, poor sanitation facilities, and limited opportunities to realize their true potential.
              </p>
              
              <p>
                Inspired by the remarkable work of Akshaya Patra in feeding millions of children, our vision is to create an educational movement that empowers lakhs of children through access to quality education, learning resources, and a nurturing environment.
              </p>

              <div className="p-6 md:p-8 bg-white/5 border-l-4 border-accent rounded-r-2xl">
                <p>
                  Under the leadership of <strong>Revathi Kamath Madam</strong>, mother of Nithin Kamath and Nikhil Kamath of Zerodha, and in association & support of <strong>Billion Hopes Trust</strong>, which has been serving society for the past 14 years, we aim to build a transparent and scalable platform for educational transformation.
                </p>
              </div>

              <div className="pt-4 space-y-4 md:space-y-6">
                <p className="text-lg md:text-xl font-headline italic text-accent">Our commitment is simple:</p>
                <p className="font-bold border-l-2 border-white/20 pl-4 md:pl-6 text-lg md:text-xl">
                  Every contribution received will be accounted for transparently and utilized solely for the intended cause.
                </p>
              </div>
            </div>

            <div className="pt-8 space-y-6 md:space-y-8 border-t border-white/10">
              <h4 className="flex items-center gap-3 md:gap-4 text-accent font-black text-xs md:text-sm uppercase tracking-widest">
                <ShieldCheck size={20} className="md:w-6 md:h-6" /> The website will publicly showcase:
              </h4>
              <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                {[
                  "Funds received",
                  "Projects undertaken",
                  "Progress updates",
                  "Impact created",
                  "Utilization reports"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <CheckCircle2 size={16} className="text-accent shrink-0 group-hover:scale-125 transition-transform" />
                    <span className="text-xs md:text-sm font-medium tracking-wide opacity-90">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-base md:text-lg font-light italic opacity-90 pt-4">
                Together, we can bring hope, opportunity, and a brighter future to thousands of children.
              </p>
            </div>
          </div>

          {/* Image Content */}
          <div className="lg:col-span-5 relative group animate-in fade-in slide-in-from-right duration-1000">
            <div className="absolute -inset-4 md:-inset-6 bg-accent/10 rounded-[2rem] md:rounded-[3rem] -rotate-2 group-hover:rotate-0 transition-transform duration-1000"></div>
            <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-[8px] md:border-[12px] border-white/5 aspect-[1050/1498] bg-slate-800">
              {whyImg && (
                <Image 
                  src={whyImg.imageUrl} 
                  alt={whyImg.description} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint={whyImg.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 bg-white/10 backdrop-blur-xl p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl">
                 <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-2 md:mb-3">Visionary Leadership</p>
                 <p className="font-headline text-xl md:text-2xl font-bold text-white leading-tight">
                   "Building a transparent and scalable platform for transformation."
                 </p>
                 <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="flex -space-x-2 md:-space-x-3">
                       <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-accent border-2 border-secondary flex items-center justify-center font-bold text-[10px] md:text-xs">RK</div>
                       <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary border-2 border-secondary flex items-center justify-center font-bold text-[10px] md:text-xs">BH</div>
                    </div>
                    <span className="text-[7px] md:text-[9px] font-black uppercase tracking-widest opacity-60">Revathi Kamath & Billion Hopes</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
