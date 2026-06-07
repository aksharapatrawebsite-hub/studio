import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function About() {
  const revathiImg = PlaceHolderImages.find(img => img.id === 'revathi-kamath');

  return (
    <section id="story" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -inset-2 bg-slate-100 rounded-lg translate-x-4 translate-y-4 -z-10"></div>
            <div className="relative rounded-lg overflow-hidden shadow-xl aspect-[4/5] bg-slate-200 border border-slate-200">
              {revathiImg && (
                <Image 
                  src={revathiImg.imageUrl} 
                  alt={revathiImg.description} 
                  fill 
                  className="object-cover"
                  data-ai-hint={revathiImg.imageHint}
                />
              )}
            </div>
            <div className="mt-8 space-y-4">
               <h4 className="text-2xl font-headline font-bold text-primary italic">"Nation-building happens when ordinary people collectively choose to participate in the future of another."</h4>
               <p className="text-sm font-bold text-accent uppercase tracking-widest">— Smt. Revathi Kamath</p>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-xs font-bold text-accent uppercase tracking-[0.4em]">The Visionary Leadership</h2>
              <h3 className="font-headline text-4xl md:text-5xl font-bold text-primary leading-tight">
                A Champion of <br/> Social Upliftment
              </h3>
            </div>
            
            <div className="space-y-6 text-md text-slate-600 font-light leading-relaxed">
              <p>
                The inspiration behind this movement is <strong>Smt. Revathi Kamath</strong>, whose lifelong commitment to sustainable living, ecology, and restoration of Mother Earth guides our institutional mission.
              </p>
              <p>
                As the mother of Nithin and Nikhil Kamath (Zerodha), her visionary leadership has transformed personal philanthropy into a scalable, transparent framework for educational excellence.
              </p>
              <div className="bg-slate-50 border-l-4 border-primary p-6 italic text-primary">
                "Akshara-Patra is an initiative of the Billion Hopes Philanthropic Fund, designed to transform rural lives through sustained support, empowering a child, uplifting a family, and building an educated nation."
              </div>
              <p>
                Supported by the 14-year legacy of the <strong>Billion Hopes Trust</strong>, we aim to bridge the gap between intent and impact through rigorous accountability and holistic child development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}