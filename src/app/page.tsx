
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { VisionaryStory } from '@/components/sections/VisionaryStory';
import { Origins } from '@/components/sections/Origins';
import { Purpose } from '@/components/sections/Purpose';
import { ImpactGallery } from '@/components/sections/ImpactGallery';
import { Sponsorship } from '@/components/sections/Sponsorship';
import { LegacyTimeline } from '@/components/sections/LegacyTimeline';
import { TransparencyHub } from '@/components/sections/TransparencyHub';
import { Team } from '@/components/sections/Team';
import { Journal } from '@/components/sections/Journal';
import { JoinMovement } from '@/components/sections/JoinMovement';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <VisionaryStory />
      <Origins />
      <ImpactGallery />
      <LegacyTimeline />
      <Purpose />
      <Sponsorship />
      <Journal />
      <TransparencyHub />
      <JoinMovement />
      <Team />
      <Footer />
    </main>
  );
}
