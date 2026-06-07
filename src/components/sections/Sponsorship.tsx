import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, Target } from 'lucide-react';

export function Sponsorship() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-accent border border-white/10">
                <Target size={14} />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Institutional Goal for 2027</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold leading-tight">
                Empowering <span className="text-accent">1 Lakh</span> Students
              </h2>
              <p className="text-xl font-light text-primary-foreground/80 leading-relaxed">
                We need your help to reach globally. Akshara-Patra is more than a project; it's a bridge between those who wish to give and those who need an opportunity to rise.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {[
                "Adopt a child for just $10/month",
                "Fund better hygiene & standards",
                "Support girl child education",
                "Introduce online education tools"
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <CheckCircle2 className="text-accent shrink-0 mt-1" size={20} />
                  <span className="text-lg font-light">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="bg-white text-secondary rounded-[2rem] shadow-2xl overflow-hidden border-none">
              <CardContent className="p-10 space-y-8">
                <div className="text-center space-y-2">
                  <p className="text-sm font-bold text-accent uppercase tracking-widest">Sponsor Program</p>
                  <h3 className="font-headline text-4xl font-bold text-primary">$10 / Month</h3>
                  <p className="text-slate-500 font-light">Less than a cup of coffee each week.</p>
                </div>
                
                <div className="space-y-4">
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
                    <span className="font-bold text-primary">Child Adoption</span>
                    <span className="text-accent font-black">$120 / Year</span>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
                    <span className="font-bold text-primary">School Infrastructure</span>
                    <span className="text-accent font-black">Custom Grant</span>
                  </div>
                </div>

                <Button className="w-full h-16 rounded-xl bg-primary text-white text-lg font-bold shadow-xl hover:bg-primary/90 transition-all">
                  Support Our Mission <ArrowRight className="ml-2" />
                </Button>

                <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest font-bold">
                  100% Accounted • measurable impact • regular reports
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
