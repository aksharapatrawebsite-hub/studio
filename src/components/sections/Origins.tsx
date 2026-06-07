import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Globe, ShieldCheck, Zap } from 'lucide-react';

export function Origins() {
  return (
    <section className="py-24 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="space-y-6 text-center">
            <h2 className="text-xs font-bold text-accent uppercase tracking-[0.5em]">The Genesis</h2>
            <h3 className="font-headline text-4xl md:text-5xl font-bold leading-tight italic">
              "A Promise that Every Child Deserves Opportunity"
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12 text-lg font-light leading-relaxed opacity-90">
            <div className="space-y-6">
              <p>
                Akshara-Patra was born from a shared vision — a belief that meaningful and sustained support can transform not just individual children, but entire communities and future generations.
              </p>
              <p>
                Over a year ago, Smt. Revathi Kamath met <strong>Dr. Dayaprasad</strong> and was deeply moved by the grassroots work being carried out in the North East of India and other underserved regions — supporting healthcare access, volunteerism, and rural development.
              </p>
            </div>
            <div className="space-y-6">
              <p>
                Recognizing a shared alignment of values, she decided to join hands to strengthen and expand this mission. Since then, she has become the guiding force and mentor, working with <strong>Anita Dasappa</strong> and <strong>Navya Raju</strong> to build a deeply accountable movement.
              </p>
              <p>
                The journey begins with the children connected to the <strong>Hallegera Village School</strong>, with the vision of gradually expanding the model worldwide.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-accent"><Heart size={24} /></div>
              <p className="text-[10px] font-bold uppercase tracking-widest">Compassion Led</p>
            </div>
            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-accent"><ShieldCheck size={24} /></div>
              <p className="text-[10px] font-bold uppercase tracking-widest">Deeply Accountable</p>
            </div>
            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-accent"><Globe size={24} /></div>
              <p className="text-[10px] font-bold uppercase tracking-widest">Global Reach</p>
            </div>
            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-accent"><Zap size={24} /></div>
              <p className="text-[10px] font-bold uppercase tracking-widest">Measurable Impact</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
