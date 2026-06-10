
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Journal } from '@/components/sections/Journal';
import { VisionaryStory } from '@/components/sections/VisionaryStory';

export default function NewsAndStoriesPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-white py-24 border-b border-slate-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="max-w-3xl space-y-6">
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary leading-tight">
              News & <span className="text-accent italic font-normal">Stories.</span>
            </h1>
            <p className="text-slate-500 text-xl font-light leading-relaxed">
              Stay connected with the heartbeat of our mission. Explore updates, personal narratives, and AI-powered reflections on our shared impact.
            </p>
          </div>
        </div>
      </div>
      <Journal />
      <VisionaryStory />
      <Footer />
    </main>
  );
}
