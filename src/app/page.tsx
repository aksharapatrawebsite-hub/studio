import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Origins } from '@/components/sections/Origins';
import { Purpose } from '@/components/sections/Purpose';
import { Sponsorship } from '@/components/sections/Sponsorship';
import { Footer } from '@/components/sections/Footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Sparkles, School, Heart, Users } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Strategic Overview Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-6 group hover:bg-primary transition-all duration-500">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <Users size={24} />
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary group-hover:text-white transition-colors">Our Vision</h3>
              <p className="text-slate-500 group-hover:text-white/80 transition-colors font-light leading-relaxed">
                Empowering 1 Million students globally by 2027 through sustainable education.
              </p>
              <Button asChild variant="link" className="p-0 text-accent font-black group-hover:text-white">
                <Link href="/who-we-are">Learn More <ArrowRight size={14} className="ml-2" /></Link>
              </Button>
            </div>

            <div className="p-10 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-6 group hover:bg-primary transition-all duration-500">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <School size={24} />
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary group-hover:text-white transition-colors">Social Works</h3>
              <p className="text-slate-500 group-hover:text-white/80 transition-colors font-light leading-relaxed">
                Transforming rural school infrastructure with radical transparency.
              </p>
              <Button asChild variant="link" className="p-0 text-accent font-black group-hover:text-white">
                <Link href="/social-works">View Projects <ArrowRight size={14} className="ml-2" /></Link>
              </Button>
            </div>

            <div className="p-10 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-6 group hover:bg-primary transition-all duration-500">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <Heart size={24} />
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary group-hover:text-white transition-colors">Impact Stories</h3>
              <p className="text-slate-500 group-hover:text-white/80 transition-colors font-light leading-relaxed">
                Hear directly from our founder through our AI Narrative Journal.
              </p>
              <Button asChild variant="link" className="p-0 text-accent font-black group-hover:text-white">
                <Link href="/news-and-stories">Read Updates <ArrowRight size={14} className="ml-2" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Origins />
      <Purpose />
      <Sponsorship />
      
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
              <Link href="/get-involved">Register Now</Link>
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
