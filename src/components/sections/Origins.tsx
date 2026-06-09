
"use client";

import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export function Origins() {
  return (
    <section id="origins" className="py-16 md:py-32 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://picsum.photos/seed/globe-pattern/1920/1080')] bg-cover"></div>
      
      <div className="container mx-auto px-6 md:px-8 relative z-10 max-w-4xl">
        <div className="space-y-8 md:space-y-12 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="space-y-4 md:space-y-6 text-center">
            <h2 className="text-4xl md:text-7xl font-bold text-accent italic font-headline leading-tight">
              Why Akshara Patra?
            </h2>
          </div>

          <div className="space-y-8 text-base md:text-xl font-light leading-relaxed opacity-95 text-center">
            <p>
              Over the years, during our visits to rural schools, we have witnessed the difficult realities faced by thousands of children—lack of quality education, inadequate infrastructure, shortage of teachers, absence of libraries and laboratories, poor sanitation facilities, and limited opportunities to realize their true potential.
            </p>
            
            <p>
              Inspired by the remarkable work of Akshaya Patra in feeding millions of children, our vision is to create an educational movement that empowers lakhs of children through access to quality education, learning resources, and a nurturing environment.
            </p>

            <div className="p-6 md:p-8 bg-white/5 border-l-4 border-accent rounded-r-2xl text-left">
              <p>
                Under the leadership of <strong>Revathi Kamath Madam</strong>, mother of Nithin Kamath and Nikhil Kamath of Zerodha, and in association & support of <strong>Billion Hopes Trust</strong>, which has been serving society for the past 14 years, we aim to build a transparent and scalable platform for educational transformation.
              </p>
            </div>

            <div className="pt-4 space-y-4 md:space-y-6">
              <p className="text-lg md:text-xl font-headline italic text-accent">Our commitment is simple:</p>
              <p className="font-bold text-lg md:text-xl">
                Every contribution received will be accounted for transparently and utilized solely for the intended cause.
              </p>
            </div>
          </div>

          <div className="pt-8 space-y-6 md:space-y-8 border-t border-white/10">
            <h4 className="flex items-center justify-center gap-3 md:gap-4 text-accent font-black text-xs md:text-sm uppercase tracking-widest">
              <ShieldCheck size={20} className="md:w-6 md:h-6" /> The website will publicly showcase:
            </h4>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 justify-center">
              {[
                "Funds received",
                "Projects undertaken",
                "Progress updates",
                "Impact created",
                "Utilization reports"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 group justify-center sm:justify-start">
                  <CheckCircle2 size={16} className="text-accent shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="text-xs md:text-sm font-medium tracking-wide opacity-90">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-base md:text-lg font-light italic opacity-90 pt-4 text-center">
              Together, we can bring hope, opportunity, and a brighter future to thousands of children.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
