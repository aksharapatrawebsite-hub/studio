import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function LegacyTimeline() {
  const tamannaImg = PlaceHolderImages.find(img => img.id === 'tamanna');

  const impactSteps = [
    { 
      title: '$10 Monthly Support', 
      description: 'A small commitment that provides a lifetime of opportunity for a rural child.' 
    },
    { 
      title: 'Direct Education Funding', 
      description: 'Your contribution goes directly to quality education resources, textbooks, and teacher support.' 
    },
    { 
      title: 'Education Adoption', 
      description: 'Adopt a child\'s entire educational journey, ensuring they never have to walk in darkness.' 
    },
    { 
      title: 'Join Visionary Leaders', 
      description: 'Join hands with Smt. Revathi Kamath and global leaders to reach 1 Million students by 2027.' 
    }
  ];

  return (
    <section className="py-24 bg-primary text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Our Impact Model</h2>
              <h3 className="font-headline text-4xl font-bold">How Your Support Builds the Future</h3>
            </div>
            <p className="text-xl text-primary-foreground/80 font-light leading-relaxed">
              For just <span className="text-white font-bold italic">$10 every month</span>, you can directly change the course of a life. Your money is funneled directly into <span className="text-white font-bold italic">quality education and adoption</span>, ensuring every child has the resources to thrive.
            </p>
            
            <div className="relative pl-8 border-l border-white/20 space-y-12">
              {impactSteps.map((item, i) => (
                <div key={i} className="relative group">
                  <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-accent group-hover:scale-150 transition-transform shadow-lg border-4 border-primary"></div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-lg text-accent uppercase tracking-wider">{item.title}</h4>
                    <p className="text-base text-primary-foreground/70 font-light">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="relative aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 bg-muted">
              {tamannaImg && (
                <Image 
                  src={tamannaImg.imageUrl} 
                  alt="Quality Education Adoption" 
                  fill 
                  className="object-cover"
                  data-ai-hint="smiling schoolchild"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-sm font-light italic">"Join hands with visionary leaders to ensure every child has an inherent right to quality education."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
