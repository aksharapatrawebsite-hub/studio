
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
import { Monitor } from 'lucide-react';

export function VisionaryStory() {
  const revathiImages = [
    PlaceHolderImages.find(img => img.id === 'revathi-kamath'),
    PlaceHolderImages.find(img => img.id === 'revathi-kamath-2'),
    PlaceHolderImages.find(img => img.id === 'revathi-kamath-3'),
  ].filter(Boolean);

  const etmImg = PlaceHolderImages.find(img => img.id === 'etm-lab');
  const legacyImg = PlaceHolderImages.find(img => img.id === 'visionary-legacy-image');

  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <section id="story" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 md:px-8 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-start">
          <div className="space-y-8 md:space-y-10 pt-4 md:pt-10">
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em]">The Inspiration</h2>
              <h3 className="font-headline text-3xl md:text-5xl font-bold text-primary leading-tight">
                About Me / <br className="hidden md:block" /> Revathi Kamath
              </h3>
            </div>
            
            <div className="space-y-6 text-sm md:text-lg text-slate-600 font-light leading-relaxed">
              <p className="first-letter:text-5xl md:first-letter:text-7xl first-letter:font-headline first-letter:text-primary first-letter:mr-2 md:first-letter:mr-3 first-letter:float-left first-letter:leading-none">
                For the past six years, I have been dedicated to transforming rural education by improving learning environments and creating better opportunities for students in aided and government schools across Karnataka.
              </p>
              <p>
                Believing that quality education is the foundation of a stronger society, my focus has been on upgrading school infrastructure through the construction of toilets, improved sanitation facilities, classroom repairs, clean drinking water systems, playground development, and the provision of sports equipment.
              </p>

              <p>
                Recognizing the importance of technology in modern learning, I have introduced computer education, digital classrooms, STEM laboratories, and <strong>ETM (Education Technology Matters)</strong> labs, ensuring that rural students have access to the same educational tools and opportunities available in urban areas.
              </p>
              
              <div className="bg-primary text-white p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <p className="italic text-lg md:text-2xl relative z-10 font-headline leading-relaxed">
                  "Every child deserves access to quality education, regardless of where they are born. We bridge the gap with knowledge, skills, and confidence."
                </p>
                <div className="mt-6 pt-4 border-t border-white/20">
                  <div className="flex items-center gap-4">
                    <div className="h-px w-8 bg-accent"></div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Smt. Revathi Kamath</span>
                      <span className="text-[8px] font-medium uppercase tracking-[0.15em] text-accent/70 mt-1">Philanthropist, Environmentalist & Entrepreneur</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-xs md:text-sm opacity-80 pt-4">
                  Supported by the 14-year legacy of the <strong>Billion Hopes Trust</strong> and the visionary leadership shared with Nithin and Nikhil Kamath (Zerodha), we continue to build a promise of educational excellence.
                </p>
                
                {/* Image card for legacy documentation */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-white aspect-[16/9] bg-slate-50 group/legacy">
                  {legacyImg && (
                    <Image 
                      src={legacyImg.imageUrl}
                      alt={legacyImg.description}
                      fill
                      className="object-cover transition-transform duration-700 group-hover/legacy:scale-105"
                      data-ai-hint={legacyImg.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group lg:pt-32 transition-transform duration-700 space-y-8 md:space-y-12">
            <div className="relative">
              <div className="absolute -inset-3 md:-inset-4 border border-slate-100 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 -z-10 rounded-xl transition-transform duration-500 group-hover:translate-x-3 group-hover:translate-y-3"></div>
              
              <Carousel 
                plugins={[plugin.current]}
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
                className="w-full relative rounded-xl overflow-hidden shadow-xl border-[6px] md:border-[12px] border-white bg-slate-100"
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
                <CarouselPrevious className="left-4 bg-white/50 backdrop-blur-sm border-none hover:bg-white hidden md:flex" />
                <CarouselNext className="right-4 bg-white/50 backdrop-blur-sm border-none hover:bg-white hidden md:flex" />
              </Carousel>

              <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 bg-accent text-white p-5 md:p-8 shadow-xl max-w-[200px] md:max-w-xs rounded-2xl z-20">
                 <p className="text-[8px] md:text-[9px] font-black uppercase tracking-widest mb-1 md:mb-2">Our Goal for 2027</p>
                 <p className="text-sm md:text-lg font-light opacity-90 leading-tight">To empower <span className="font-bold text-white underline decoration-white/30 underline-offset-4">1 Lakh Students</span> globally.</p>
              </div>
            </div>

            <div className="relative pt-6 md:pt-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 md:border-4 border-white aspect-[3/2] bg-slate-50 group/etm">
                {etmImg && (
                  <Image 
                    src={etmImg.imageUrl}
                    alt={etmImg.description}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/etm:scale-105"
                    data-ai-hint={etmImg.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent md:opacity-0 group-hover/etm:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white md:opacity-0 group-hover/etm:opacity-100 transition-opacity">
                  <div className="flex items-center gap-2">
                    <Monitor className="w-4 h-4 text-accent" />
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">ETM Lab Initiative</span>
                  </div>
                </div>
              </div>
              <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg md:rounded-xl shadow-md flex items-center justify-center text-primary z-10 border border-slate-100">
                <Monitor className="w-5 h-5 md:w-6 md:h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
