
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, Target, Heart, DollarSign } from 'lucide-react';

export function Sponsorship() {
  const fundUsage = [
    "School fee assistance for vulnerable children",
    "Uniforms, textbooks, and examination fees",
    "Support for girl child education",
    "Infrastructure: Toilets & Water Filters",
    "Laboratory & Classroom support",
    "Monitoring & Donor Reporting"
  ];

  return (
    <section id="sponsorship" className="py-32 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://picsum.photos/seed/pattern/1920/1080')] bg-fixed"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 text-accent border border-white/10">
                <Target size={16} />
                <span className="text-xs font-black uppercase tracking-[0.3em]">Goal for 2027: Empower 1 Lakh Students</span>
              </div>
              <h2 className="font-headline text-6xl md:text-8xl font-bold leading-tight">
                Invest in <br/> <span className="text-accent italic font-normal">Human Potential.</span>
              </h2>
              <p className="text-2xl font-light text-primary-foreground/80 leading-relaxed max-w-2xl">
                Akshara-Patra is more than a project; it's a bridge. We need your help to reach globally and transform the future of thousands of rural children.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
              {fundUsage.map((item, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="mt-1 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-lg font-light opacity-90 group-hover:opacity-100 transition-opacity">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="bg-white text-secondary rounded-[3rem] shadow-2xl overflow-hidden border-none relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-accent"></div>
              <CardContent className="p-12 space-y-10">
                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                    <Heart size={32} className="fill-accent" />
                  </div>
                  <p className="text-xs font-black text-accent uppercase tracking-[0.4em]">Adopt a Child</p>
                  <h3 className="font-headline text-6xl font-bold text-primary leading-none tracking-tighter">$10 <span className="text-2xl font-light opacity-50 tracking-normal">/ Month</span></h3>
                  <p className="text-slate-500 font-light text-lg">Less than a cup of coffee each week, <br/> a lifetime of opportunity for a child.</p>
                </div>
                
                <div className="space-y-4">
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex justify-between items-center group hover:bg-slate-100 transition-colors">
                    <div className="space-y-1">
                      <span className="font-bold text-primary block text-lg">Annual Adoption</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Single Child Support</span>
                    </div>
                    <span className="text-accent font-black text-3xl">$120</span>
                  </div>
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex justify-between items-center group hover:bg-slate-100 transition-colors">
                    <div className="space-y-1">
                      <span className="font-bold text-primary block text-lg">School Infrastructure</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Custom Grants</span>
                    </div>
                    <span className="text-accent font-black text-3xl"><DollarSign size={24} className="inline" /></span>
                  </div>
                </div>

                <Button className="w-full h-20 rounded-2xl bg-primary text-white text-xl font-bold shadow-2xl hover:bg-primary/90 hover:-translate-y-1 transition-all">
                  Sponsor My Vision <ArrowRight className="ml-3" />
                </Button>

                <div className="pt-6 border-t border-slate-100 text-center">
                  <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-black">
                    100% Accounted • radical transparency • regular impact reports
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
