
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Camera } from 'lucide-react';

export function VisionaryStory() {
  const revathiImages = [
    PlaceHolderImages.find(img => img.id === 'revathi-kamath'),
    PlaceHolderImages.find(img => img.id === 'revathi-kamath-2'),
    PlaceHolderImages.find(img => img.id === 'revathi-kamath-3'),
  ].filter(Boolean);

  const visitImg = PlaceHolderImages.find(img => img.id === 'revathi-kamath-2');

  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <section id="story" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
          <div className="space-y-10 pt-10">
            <div className="space-y-4">
              <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em]">The Inspiration</h2>
              <h3 className="font-headline text-3xl md:text-5xl font-bold text-primary leading-tight">
                About Me / <br/> Revathi Kamath
              </h3>
            </div>
            
            <div className="space-y-6 text-base md:text-lg text-slate-600 font-light leading-relaxed">
              <p className="first-letter:text-7xl first-letter:font-headline first-letter:text-primary first-letter:mr-3 first-letter:float-left first-letter:leading-none">
                For the past six years, I have been dedicated to transforming rural education by improving learning environments and creating better opportunities for students in aided and government schools across Karnataka.
              </p>
              <p>
                Believing that quality education is the foundation of a stronger society, my focus has been on upgrading school infrastructure through the construction of toilets, improved sanitation facilities, classroom repairs, clean drinking water systems, playground development, and the provision of sports equipment.
              </p>

              {/* Added Image Section for Madam's Visit */}
              <div className="relative group my-12 animate-in fade-in zoom-in duration-700">
                <div className="absolute -inset-2 bg-slate-100 rounded-3xl -rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-slate-200">
                  {visitImg && (
                    <Image 
                      src={visitImg.imageUrl} 
                      alt="Madam's visit to school" 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      data-ai-hint="woman visiting school"
                    />
                  )}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-slate-100 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Camera size={16} />
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-primary leading-none mb-1">On-Ground Impact</p>
                      <p className="text-xs font-bold text-secondary">Madam's visit to rural school sites</p>
                    </div>
                  </div>
                </div>
              </div>

              <p>
                Recognizing the importance of technology in modern learning, I have introduced computer education, digital classrooms, STEM laboratories, and <strong>ETM (Education Technology Matters)</strong> labs, ensuring that rural students have access to the same educational tools and opportunities available in urban areas.
              </p>
              
              <div className="bg-primary text-white p-8 md:p-10 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <p className="italic text-xl md:text-2xl relative z-10 font-headline leading-relaxed">
                  "Every child deserves access to quality education, regardless of where they are born. We bridge the gap with knowledge, skills, and confidence."
                </p>
                <div className="mt-6 pt-4 border-t border-white/20 flex items-center gap-4">
                  <div className="h-px w-8 bg-accent"></div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-accent">Smt. Revathi Kamath</span>
                </div>
              </div>

              <p className="text-sm opacity-80 pt-4">
                Supported by the 14-year legacy of the <strong>Billion Hopes Trust</strong> and the visionary leadership shared with Nithin and Nikhil Kamath (Zerodha), we continue to build a promise of educational excellence.
              </p>
            </div>
          </div>

          <div className="relative group lg:-translate-y-12 transition-transform duration-700">
            <div className="absolute -inset-4 border border-slate-100 translate-x-6 translate-y-6 -z-10 rounded-xl transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"></div>
            
            <Carousel 
              plugins={[plugin.current]}
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
              className="w-full relative rounded-xl overflow-hidden shadow-xl border-[8px] md:border-[12px] border-white bg-slate-100"
            >
              <CarouselContent>
                {revathiImages.map((img, index) => (
                  <CarouselItem key={index}>
                    <div className="relative aspect-[1600/983] w-full">
                      {img && (
                        <Image 
                          src={img.imageUrl} 
                          alt={img.description} 
                          fill 
                          className="object-cover transition-transform duration-1000 group-hover:scale-105"
                          data-ai-hint={img.imageHint}
                        />
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4 bg-white/50 backdrop-blur-sm border-none hover:bg-white" />
              <CarouselNext className="right-4 bg-white/50 backdrop-blur-sm border-none hover:bg-white" />
            </Carousel>

            <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-accent text-white p-6 md:p-8 shadow-xl max-w-[240px] md:max-w-xs rounded-2xl z-20">
               <p className="text-[9px] font-black uppercase tracking-widest mb-2">Our Goal for 2027</p>
               <p className="text-base md:text-lg font-light opacity-90 leading-tight">To empower <span className="font-bold text-white underline decoration-white/30 underline-offset-4">1 Lakh Students</span> globally through quality education.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
