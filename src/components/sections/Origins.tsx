
import React from 'react';
import { Heart, ShieldCheck, Globe, Zap, Users } from 'lucide-react';

export function Origins() {
  return (
    <section id="origins" className="py-24 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://picsum.photos/seed/globe-pattern/1920/1080')] bg-cover"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="space-y-4 text-center">
            <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.6em]">Why Akshara Patra</h2>
            <h3 className="font-headline text-4xl md:text-6xl font-bold leading-tight italic">
              "A Promise that Every Child Deserves Opportunity"
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-16 text-lg font-light leading-relaxed opacity-90">
            <div className="space-y-6">
              <p>
                Akshara-Patra was born from a shared vision — a belief that meaningful and sustained support can transform not just individual children, but entire communities and future generations.
              </p>
              <p>
                Over a year ago, Smt. Revathi Kamath met <strong>Dr. Dayaprasad</strong> and was deeply moved by the grassroots work being carried out in the North East of India and other underserved regions — supporting healthcare, volunteerism, and rural development.
              </p>
              <div className="flex items-center gap-5 pt-6 border-t border-white/10">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                  <Users size={24} />
                </div>
                <p className="text-xs italic text-slate-400">Working closely with Anita Dasappa and Navya Raju to build a deeply accountable movement.</p>
              </div>
            </div>
            <div className="space-y-6">
              <p>
                Recognizing a shared alignment of values, she decided to join hands to strengthen and expand this mission. Functioning under the stewardship of <strong>AarogyaSeva USA</strong> and BHPF, we aim for radical transparency and measurable impact.
              </p>
              <p>
                The journey begins with the children connected to the <strong>Hallegera Village School</strong>, with the vision of gradually expanding the model worldwide. Akshara-Patra is more than a project; it is a bridge between intent and impact.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
            {[
              { icon: <Heart size={24} />, label: "Compassion Led" },
              { icon: <ShieldCheck size={24} />, label: "Deeply Accountable" },
              { icon: <Globe size={24} />, label: "Global Reach" },
              { icon: <Zap size={24} />, label: "Measurable Impact" }
            ].map((item, i) => (
              <div key={i} className="text-center space-y-3 group cursor-default">
                <div className="mx-auto w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-lg border border-white/10">{item.icon}</div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-70 group-hover:opacity-100 transition-opacity">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
