import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { VisionaryStory } from '@/components/sections/VisionaryStory';
import { Team } from '@/components/sections/Team';
import { Purpose } from '@/components/sections/Purpose';

export default function WhoWeArePage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-slate-50 py-12 border-b border-slate-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary">Who We Are</h1>
          <p className="text-slate-500 mt-4 text-xl font-light max-w-2xl">
            A flagship initiative led by Smt. Revathi Kamath—renowned philanthropist, environmentalist, and entrepreneur—dedicated to the restoration of Mother Earth and social upliftment.
          </p>
        </div>
      </div>
      <VisionaryStory />
      <Purpose />
      <Team />
      <Footer />
    </main>
  );
}
