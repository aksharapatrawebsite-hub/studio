
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { JoinMovement } from '@/components/sections/JoinMovement';
import { Sponsorship } from '@/components/sections/Sponsorship';

export default function GetInvolvedPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-slate-50 py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h1 className="font-headline text-5xl md:text-8xl font-bold text-secondary leading-tight">
                Join the <br/> <span className="text-primary italic font-normal">Mission.</span>
              </h1>
              <p className="text-slate-500 text-xl font-light leading-relaxed">
                Whether as a donor, a member, or a volunteer, your presence strengthens the grassroots transformation we are building together.
              </p>
            </div>
          </div>
        </div>
      </div>
      <JoinMovement />
      <Sponsorship />
      <Footer />
    </main>
  );
}
