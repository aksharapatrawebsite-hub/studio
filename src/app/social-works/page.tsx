
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { ImpactGallery } from '@/components/sections/ImpactGallery';
import { Purpose } from '@/components/sections/Purpose';

export default function SocialWorksPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-1/2"></div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <h1 className="font-headline text-5xl md:text-8xl font-bold">Social Works</h1>
          <p className="text-accent mt-6 text-xl md:text-2xl font-light italic max-w-3xl">
            Documenting the journey from dilapidated structures to beacons of educational hope.
          </p>
        </div>
      </div>
      <ImpactGallery />
      <div className="bg-white">
        <Purpose />
      </div>
      <Footer />
    </main>
  );
}
