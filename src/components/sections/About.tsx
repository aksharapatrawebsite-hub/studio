
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function About() {
  const revathiImg = PlaceHolderImages.find(img => img.id === 'revathi-kamath')!;

  return (
    <section id="story" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] border-8 border-background">
              <Image 
                src={revathiImg.imageUrl} 
                alt={revathiImg.description} 
                fill 
                className="object-cover"
                data-ai-hint={revathiImg.imageHint}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-white p-8 rounded-2xl shadow-xl max-w-xs">
              <p className="font-headline italic text-lg">"My life's commitment is to social upliftment and the restoration of Mother Earth."</p>
              <p className="mt-4 font-bold uppercase tracking-widest text-xs opacity-80">— Revathi Kamath</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Our Founder's Vision</h2>
              <h3 className="font-headline text-4xl font-bold leading-tight">Letters in a Copper Vessel: A Journey of Hope</h3>
            </div>
            
            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                As a mother and a lifelong advocate for sustainable living, I have always believed that the strongest foundations of a nation are built at the grassroots level. My journey took a transformative turn when I met <span className="text-primary font-medium italic">Dr. Dayaprasad</span>.
              </p>
              <p>
                In our conversations, the door opened to strengthening work in underserved regions, where education is often a luxury rather than a right. This ultimate realization gave birth to the <span className="text-primary font-medium">Akshara Patra</span> initiative.
              </p>
              <p>
                Our movement is simple but profound: to ensure every child has access to the tools they need to learn, grow, and break the cycle of poverty. We don't just build schools; we build futures.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-2">
                <p className="text-4xl font-headline font-bold text-primary">1M+</p>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Students by 2027</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-headline font-bold text-primary">100%</p>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Transparency</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
