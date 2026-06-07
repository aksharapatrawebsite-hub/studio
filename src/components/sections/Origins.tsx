
import React from 'react';
import { Heart, ShieldCheck, Globe, Zap, Users } from 'lucide-react';

export function Origins() {
  return (
    <section className="py-32 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://picsum.photos/seed/globe-pattern/1920/1080')] bg-cover"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-20">
          <div className="space-y-6 text-center">
            <h2 className="text-xs font-bold text-accent uppercase tracking-[0.6em]">The Genesis</h2>
            <h3 className="font-headline text-5xl md:text-7xl font-bold leading-tight italic">
              "A Promise that Every Child Deserves Opportunity"
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-20 text-xl font-light leading-relaxed opacity-90">
            <div className="space-y-8">
              <p>
                Akshara-Patra was born from a shared vision — a belief that meaningful and sustained support can transform not just individual children, but entire communities and future generations.
              </p>
              <p>
                Over a year ago, I met <strong>Dr. Dayaprasad</strong> and was deeply moved by the grassroots work being carried out in the North East of India and other underserved regions — supporting healthcare access, volunteerism, and rural development.
              </p>
              <div className="flex items-center gap-6 pt-6 border-t border-white/10">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                  <Users size={32} />
                </div>
                <p className="text-sm italic text-slate-400">Collaborating with Dr. Dayaprasad to institutionalize global educational equality.</p>
              </div>
            </div>
            <div className="space-y-8">
              <p>
                Recognizing a shared alignment of values, I decided to join hands to strengthen and expand this mission. Since then, I have become the guiding force and mentor, working with <strong>Anita Dasappa</strong> and <strong>Navya Raju</strong> to build a deeply accountable movement.
              </p>
              <p>
                The journey begins with the children connected to the <strong>Hallegera Village School</strong>, with the vision of gradually expanding the model worldwide. Akshara-Patra is more than a project; it is a bridge between those who wish to give and those who need an opportunity to rise.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16 border-t border-white/10">
            {[
              { icon: <Heart size={32} />, label: "Compassion Led" },
              { icon: <ShieldCheck size={32} />, label: "Deeply Accountable" },
              { icon: <Globe size={32} />, label: "Global Reach" },
              { icon: <Zap size={32} />, label: "Measurable Impact" }
            ].map((item, i) => (
              <div key={i} className="text-center space-y-4 group cursor-default">
                <div className="mx-auto w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-xl border border-white/10">{item.icon}</div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] opacity-70 group-hover:opacity-100 transition-opacity">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
