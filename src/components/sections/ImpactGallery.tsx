
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRightLeft } from 'lucide-react';

export function ImpactGallery() {
  const schools = [
    {
      id: 'halegeri',
      name: 'Halegeri Village School',
      before: PlaceHolderImages.find(img => img.id === 'halegeri-before')!,
      after: PlaceHolderImages.find(img => img.id === 'halegeri-after')!,
      impact: 'Complete structural renovation and 35 years of legacy restoration.'
    },
    {
      id: 'bessegarhalli',
      name: 'Bessegarhalli Village School',
      before: PlaceHolderImages.find(img => img.id === 'bessegarhalli-before')!,
      after: PlaceHolderImages.find(img => img.id === 'bessegarhalli-after')!,
      impact: 'New playgrounds, ETM lab, and hygiene facilities.'
    },
    {
      id: 'naganayakanahalli',
      name: 'Naganayakanahalli School',
      before: PlaceHolderImages.find(img => img.id === 'naganayakanahalli-before')!,
      after: PlaceHolderImages.find(img => img.id === 'naganayakanahalli-after')!,
      impact: 'Modern water filtration systems and safe restroom facilities.'
    }
  ];

  const [activeView, setActiveView] = useState<Record<string, 'before' | 'after'>>({
    halegeri: 'after',
    bessegarhalli: 'after',
    naganayakanahalli: 'after'
  });

  const toggleView = (id: string) => {
    setActiveView(prev => ({
      ...prev,
      [id]: prev[id] === 'before' ? 'after' : 'before'
    }));
  };

  return (
    <section id="impact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Restoration Impact</h2>
          <h3 className="font-headline text-4xl font-bold italic">Seeing is Believing</h3>
          <p className="text-muted-foreground font-light">
            Our pilot school projects represent the tangible transformations we are bringing to rural India.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {schools.map((school) => (
            <div key={school.id} className="group space-y-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image 
                  src={activeView[school.id] === 'before' ? school.before.imageUrl : school.after.imageUrl}
                  alt={school.name}
                  fill
                  className="object-cover transition-opacity duration-500"
                  data-ai-hint={activeView[school.id] === 'before' ? school.before.imageHint : school.after.imageHint}
                />
                <div className="absolute bottom-4 right-4 z-10">
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    onClick={() => toggleView(school.id)}
                    className="rounded-full shadow-lg bg-white/90 backdrop-blur"
                  >
                    <ArrowRightLeft className="w-4 h-4 mr-2" />
                    View {activeView[school.id] === 'before' ? 'After' : 'Before'}
                  </Button>
                </div>
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-lg ${activeView[school.id] === 'before' ? 'bg-orange-500' : 'bg-green-500'}`}>
                  {activeView[school.id]}
                </div>
              </div>
              <div className="space-y-2 px-2">
                <h4 className="font-headline text-2xl font-bold text-primary">{school.name}</h4>
                <p className="text-muted-foreground font-light text-sm italic">{school.impact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
