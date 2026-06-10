import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { VisionaryStory } from '@/components/sections/VisionaryStory';
import { Origins } from '@/components/sections/Origins';
import { Purpose } from '@/components/sections/Purpose';
import { ImpactGallery } from '@/components/sections/ImpactGallery';
import { LegacyTimeline } from '@/components/sections/LegacyTimeline';
import { Journal } from '@/components/sections/Journal';
import { Sponsorship } from '@/components/sections/Sponsorship';
import { JoinMovement } from '@/components/sections/JoinMovement';
import { Team } from '@/components/sections/Team';
import { Footer } from '@/components/sections/Footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Introduction Section */}
      <VisionaryStory />
      
      {/* Visual Documentation - Placed after madam's intro as requested */}
      <ImpactGallery />
      
      {/* Mission Logic and Origins */}
      <Origins />
      
      {/* Strategic Pillars */}
      <Purpose />
      
      {/* Investment/Sponsorship - Now directly following Pillars as requested */}
      <Sponsorship />
      
      {/* Impact Model & Timeline */}
      <LegacyTimeline />
      
      {/* Engagement Sections */}
      <Journal />
      <JoinMovement />
      
      {/* Core Team Section - Added here below the AI generator */}
      <Team />
      
      {/* Dynamic CTA Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 text-center max-w-4xl space-y-10">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20">
            <Sparkles size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Join the movement</span>
          </div>
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-secondary">
            Ready to be part of the <span className="text-primary italic font-normal">Transformation?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-xl h-14 px-10">
              <Link href="#join">Register Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl h-14 px-10 border-primary/20">
              <Link href="/donate">Support our Mission</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
