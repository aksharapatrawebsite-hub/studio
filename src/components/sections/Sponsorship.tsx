"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, Target, Heart, DollarSign } from 'lucide-react';
import Link from 'next/link';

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
    <section id="sponsorship" className="py-16 md:py-24 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://picsum.photos/seed/pattern/1920/1080')] bg-fixed"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-8 md:space-y-10 text-center md:text-left">
            <div className="space-y-4 md:space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/10 text-accent border border-white/10 mx-auto md:mx-0">
                <Target size={14} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Goal for 2027: 1 Lakh Students</span>
              </div>
              <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
                Invest in <br className="hidden sm:block" /> <span className="text-accent italic font-normal">Children's Education.</span>
              </h2>
              <p className="text-base sm:text-xl font-light text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto md:mx-0">
                Akshara-Patra is more than a project; it's a bridge. We need your help to reach globally and transform the future of thousands of rural children.
              </p>
            </div>

            <div className="flex justify-center md:justify-start">
              <div className="inline-flex flex-col gap-y-4 text-left">
                {fundUsage.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start group">
                    <div className="mt-1 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all shrink-0">
                      <CheckCircle2 size={12} />
                    </div>
                    <span className="text-sm sm:text-base font-light opacity-90 group-hover:opacity-100 transition-opacity">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="bg-white text-secondary rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border-none relative max-w-md mx-auto">
              <div className="absolute top-0 left-0 w-full h-2 bg-accent"></div>
              <CardContent className="p-6 md:p-10 space-y-6 md:space-y-8 text-center">
                <div className="text-center space-y-2 md:space-y-3">
                  <div className="mx-auto w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-2">
                    <Heart size={24} className="fill-accent" />
                  </div>
                  <p className="text-[9px] md:text-[10px] font-black text-accent uppercase tracking-[0.4em]">Adopt a Child</p>
                  <h3 className="font-headline text-4xl md:text-5xl font-bold text-primary leading-none tracking-tighter">$10 <span className="text-xl font-light opacity-50 tracking-normal">/ Month</span></h3>
                  <p className="text-slate-500 font-light text-sm md:text-base leading-snug">A cup of coffee each week for a lifetime of opportunity.</p>
                </div>
                
                <div className="space-y-2 md:space-y-3">
                  <Link href="/donate?amount=120" className="block text-left">
                    <div className="p-4 md:p-6 bg-slate-50 rounded-xl md:rounded-2xl border border-slate-100 flex justify-between items-center group hover:bg-slate-100 transition-colors">
                      <div className="space-y-1">
                        <span className="font-bold text-primary block text-sm md:text-base">Annual Adoption</span>
                        <span className="text-[8px] md:text-[9px] font-bold text-slate-400 uppercase tracking-widest">Single Child Support</span>
                      </div>
                      <span className="text-accent font-black text-xl md:text-2xl">$120</span>
                    </div>
                  </Link>
                  <Link href="/donate" className="block text-left">
                    <div className="p-4 md:p-6 bg-slate-50 rounded-xl md:rounded-2xl border border-slate-100 flex justify-between items-center group hover:bg-slate-100 transition-colors">
                      <div className="space-y-1">
                        <span className="font-bold text-primary block text-sm md:text-base">Infrastructure Support</span>
                        <span className="text-[8px] md:text-[9px] font-bold text-slate-400 uppercase tracking-widest">Custom Grants</span>
                      </div>
                      <span className="text-accent font-black text-xl md:text-2xl"><DollarSign size={18} className="inline" /></span>
                    </div>
                  </Link>
                </div>

                <Button asChild className="w-full h-14 md:h-16 rounded-xl bg-primary text-white text-base md:text-lg font-bold shadow-xl hover:bg-primary/90 hover:-translate-y-1 transition-all">
                  <Link href="/donate">
                    Donate Today <ArrowRight className="ml-3 w-5 h-5" />
                  </Link>
                </Button>

                <div className="pt-4 border-t border-slate-100 text-center">
                  <p className="text-[8px] text-slate-400 uppercase tracking-[0.2em] font-black">
                    100% Accounted • radical transparency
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
