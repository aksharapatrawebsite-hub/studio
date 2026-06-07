
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function LegacyTimeline() {
  const tamannaImg = PlaceHolderImages.find(img => img.id === 'tamanna')!;

  const timelineData = [
    { year: '1991', title: 'Tamanna’s Dream', description: 'A local visionary, Tamanna, begins his mission to bring a school to fifteen villages.' },
    { year: '2005', title: 'The Struggle', description: 'Years of dedicated hard work amidst extreme resource constraints.' },
    { year: '2018', title: 'A Lasting Legacy', description: 'Tamanna passes away, leaving behind a half-built dream that inspired a village.' },
    { year: '2024', title: 'Akshara Patra Born', description: 'Under Smt. Revathi Kamath’s leadership, we pick up the mantle to complete the vision.' }
  ];

  return (
    <section className="py-24 bg-primary text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">The 35-Year Journey</h2>
              <h3 className="font-headline text-4xl font-bold">Halegeri School & The Story of Tamanna</h3>
            </div>
            <p className="text-xl text-primary-foreground/80 font-light leading-relaxed">
              For over three decades, a simple man named <span className="text-white font-bold italic">Tamanna</span> dedicated every waking breath to building a school for fifteen surrounding villages. He ultimately passed away in the very corridors he was trying to build, leaving an unfinished dream.
            </p>
            
            <div className="relative pl-8 border-l border-white/20 space-y-12">
              {timelineData.map((item, i) => (
                <div key={i} className="relative group">
                  <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-accent group-hover:scale-150 transition-transform shadow-lg border-4 border-primary"></div>
                  <div className="space-y-2">
                    <span className="text-accent font-bold tracking-tighter text-2xl font-headline">{item.year}</span>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-sm text-primary-foreground/70 font-light">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="relative aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
              <Image 
                src={tamannaImg.imageUrl} 
                alt={tamannaImg.description} 
                fill 
                className="object-cover"
                data-ai-hint={tamannaImg.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-sm font-light italic">"He sacrificed everything so that the children of these fifteen villages would never have to walk in darkness."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
