import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function About() {
  const revathiImg = PlaceHolderImages.find(img => img.id === 'revathi-kamath');

  return (
    <section id="story" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/30 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-accent/5 rounded-[2rem] -rotate-2 group-hover:rotate-0 transition-transform"></div>
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[3/4] border-[12px] border-white bg-muted">
              {revathiImg && (
                <Image 
                  src={revathiImg.imageUrl} 
                  alt={revathiImg.description} 
                  fill 
                  className="object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
                  data-ai-hint={revathiImg.imageHint}
                />
              )}
            </div>
            <div className="absolute -bottom-10 -left-10 bg-primary text-white p-10 rounded-3xl shadow-2xl max-w-sm">
              <p className="font-headline italic text-xl leading-relaxed">
                "Nation-building happens when ordinary people collectively choose to participate in the future of another."
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="h-px w-8 bg-accent"></div>
                <p className="font-bold uppercase tracking-[0.2em] text-xs text-accent">Smt. Revathi Kamath</p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-sm font-bold text-accent uppercase tracking-[0.4em]">The Visionary</h2>
              <h3 className="font-headline text-5xl md:text-6xl font-bold text-primary leading-tight">
                A Flagship of <br/> Compassion
              </h3>
            </div>
            
            <div className="space-y-8 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                The inspiration behind this initiative comes from <strong>Smt. Revathi Kamath</strong>, whose lifelong commitment to social upliftment, sustainable living, and the restoration of Mother Earth has inspired a movement that seeks to bridge the gap between intent and impact.
              </p>
              <p>
                As the mother of Nithin and Nikhil Kamath of Zerodha, her visionary leadership guides Akshara Patra to reach over 1 Million students by 2027. One child. One family. One generation at a time.
              </p>
              <div className="bg-secondary/50 p-8 rounded-2xl border-l-4 border-accent italic text-primary/80">
                "At its heart, Akshara-Patra is a bridge — connecting those who wish to give with those who simply need an opportunity to rise."
              </div>
              <p>
                In association with <strong>Billion Hopes Trust</strong>, serving society for 14 years, we aim to build a transparent, scalable platform for educational transformation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}