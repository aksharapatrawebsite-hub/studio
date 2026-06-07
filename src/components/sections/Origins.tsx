
import React from 'react';
import { Heart, ShieldCheck, Globe, Zap, Users } from 'lucide-react';

export function Origins() {
  return (
    <section id="origins" className="py-28 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://picsum.photos/seed/globe-pattern/1920/1080')] bg-cover"></div>
      
      <div className="container mx-auto px-8 relative z-10 max-w-7xl">
        <div className="max-w-4xl mx-auto space-y-20">
          <div className="space-y-6 text-center">
            <h2 className="text-[12px] font-bold text-accent uppercase tracking-[0.6em]">Why Akshara Patra</h2>
            <h3 className="font-headline text-5xl md:text-7xl font-bold leading-tight italic">
              "A Promise that Every Child Deserves Opportunity"
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-20 text-lg font-light leading-relaxed opacity-95">
            <div className="space-y-8">
              <p>
                Akshara-Patra was born from a shared vision — a belief that meaningful and sustained support can transform not just individual children, but entire communities and future generations.
              </p>
              <p>
                Over a year ago, I met <strong>Dr. Dayaprasad</strong> and was deeply moved by the grassroots work being carried out in underserved regions — supporting healthcare, volunteerism, and rural development.
              </p>
              <div className="flex items-center gap-6 pt-10 border-t border-white/10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-accent shrink-0 border border-white/10">
                  <Users size={32} />
                </div>
                <p className="text-sm italic text-slate-400">Working closely with core team members Anita Dasappa and Navya Raju to build a deeply accountable movement.</p>
              </div>
            </div>
            <div className="space-y-8">
              <p>
                Recognizing a shared alignment of values, we decided to join hands to strengthen and expand this mission. Functioning under the stewardship of <strong>AarogyaSeva USA</strong> and BHPF, we aim for radical transparency and measurable impact.
              </p>
              <p>
                The journey begins with the families connected to the <strong>Hallegera Village School</strong>, with the vision of gradually expanding this institutional model worldwide. Akshara-Patra is more than a project; it is a bridge.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pt-16 border-t border-white/10">
            {[
              { icon: <Heart size={28} />, label: "Compassion Led" },
              { icon: <ShieldCheck size={28} />, label: "Deeply Accountable" },
              { icon: <Globe size={28} />, label: "Global Reach" },
              { icon: <Zap size={28} />, label: "Measurable Impact" }
            ].map((item, i) => (
              <div key={i} className="text-center space-y-4 group cursor-default">
                <div className="mx-auto w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-xl border border-white/10">{item.icon}</div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] opacity-70 group-hover:opacity-100 transition-opacity">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
