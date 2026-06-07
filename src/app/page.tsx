
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Purpose } from '@/components/sections/Purpose';
import { ImpactGallery } from '@/components/sections/ImpactGallery';
import { LegacyTimeline } from '@/components/sections/LegacyTimeline';
import { TransparencyHub } from '@/components/sections/TransparencyHub';
import { Team } from '@/components/sections/Team';
import { Journal } from '@/components/sections/Journal';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Purpose />
      <ImpactGallery />
      <LegacyTimeline />
      <Journal />
      <TransparencyHub />
      <Team />
      <Footer />
    </main>
  );
}
