
import React from 'react';
import { School, Users, Droplets, BookOpen, ShieldCheck, ArrowRight } from 'lucide-react';

export function LegacyTimeline() {
  const distributionItems = [
    {
      school: "Hallegere Village School",
      allocation: "₹20,000 / month",
      purpose: "Quality Teacher Appointment",
      icon: <Users className="text-accent" size={20} />
    },
    {
      school: "Besagarahalli School",
      allocation: "₹20,000 / month",
      purpose: "Quality Teacher Appointment",
      icon: <Users className="text-accent" size={20} />
    },
    {
      school: "Naganayakanahalli School",
      allocation: "₹10,000 / month",
      purpose: "Quality Teacher Appointment",
      icon: <Users className="text-accent" size={20} />
    },
    {
      school: "Unified Health & Hygiene",
      allocation: "Remainder Fund",
      purpose: "Toilet maintenance, hygiene kits, and safe drinking water systems.",
      icon: <Droplets className="text-accent" size={20} />
    },
    {
      school: "Student Resources",
      allocation: "Remainder Fund",
      purpose: "Books, uniforms, and examination fee support.",
      icon: <BookOpen className="text-accent" size={20} />
    }
  ];

  const impactSteps = [
    { 
      title: '$10 Monthly Support', 
      description: 'A small commitment that provides a lifetime of opportunity for a rural child.' 
    },
    { 
      title: 'Direct Education Funding', 
      description: 'Your contribution goes directly to quality education resources and teacher support.' 
    },
    { 
      title: 'Institutional Adoption', 
      description: 'Funding the salaries of expert tutors who bring modern standards to rural classrooms.' 
    },
    { 
      title: '1M Students by 2027', 
      description: 'Joining a global movement of transparency and measurable social upliftment.' 
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left Column: Context */}
          <div className="space-y-10 md:space-y-12 text-center md:text-left">
            <div className="space-y-4 md:space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/10 text-accent border border-white/10">
                <ShieldCheck size={14} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our Impact Model</span>
              </div>
              <h2 className="font-headline text-3xl sm:text-5xl md:text-6xl font-bold leading-tight">
                How Your Support <br/>
                <span className="text-accent italic font-normal">Builds the Future.</span>
              </h2>
              <p className="text-base sm:text-xl text-primary-foreground/80 font-light leading-relaxed max-w-xl mx-auto md:mx-0">
                For just <span className="text-white font-bold italic">$10 every month</span>, you fuel a radical transformation. Your commitment allows us to appoint dedicated, high-quality teachers and maintain world-class infrastructure.
              </p>
            </div>
            
            <div className="relative pl-0 md:pl-8 border-l-0 md:border-l border-white/20 space-y-10 md:space-y-12 ml-0 md:ml-0 text-center md:text-left">
              {impactSteps.map((item, i) => (
                <div key={i} className="relative group">
                  <div className="hidden md:block absolute -left-[33px] md:-left-[41px] top-1.5 w-4 h-4 rounded-full bg-accent group-hover:scale-150 transition-transform shadow-lg border-4 border-primary"></div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-base md:text-lg text-accent uppercase tracking-wider">{item.title}</h4>
                    <p className="text-sm md:text-base text-primary-foreground/70 font-light">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Financial Distribution Flow */}
          <div className="space-y-6 md:space-y-8 mt-4 lg:mt-0">
            <div className="bg-white text-secondary rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden border-none p-5 sm:p-8 md:p-12 space-y-8 md:space-y-10 text-center md:text-left">
              <div className="space-y-3 md:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-[9px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] md:tracking-[0.4em]">Milestone Distribution</p>
                  <span className="px-3 py-1 bg-primary/5 text-primary rounded-full text-[9px] md:text-[10px] font-bold mx-auto sm:mx-0">$1,000 USD / Milestone</span>
                </div>
                <h3 className="font-headline text-2xl md:text-4xl font-bold text-secondary">The Power of $1,000</h3>
                <p className="text-slate-500 font-light text-xs md:text-sm leading-relaxed max-w-md mx-auto md:mx-0">
                  Every 100 visionaries who contribute $10 allow us to execute this monthly strategic plan across our three primary school sites.
                </p>
              </div>

              <div className="space-y-3 md:space-y-4">
                {distributionItems.map((item, idx) => (
                  <div key={idx} className="group flex items-start sm:items-center gap-4 md:gap-6 p-4 md:p-6 bg-slate-50 rounded-xl md:rounded-2xl border border-slate-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                        <h5 className="font-bold text-secondary text-xs sm:text-sm md:text-base leading-tight">{item.school}</h5>
                        <span className="text-primary font-black text-[11px] sm:text-sm">{item.allocation}</span>
                      </div>
                      <p className="text-[10px] md:text-xs text-slate-400 font-medium leading-relaxed uppercase tracking-wider">
                        {item.purpose}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 md:pt-8 border-t border-slate-100 text-center space-y-4">
                <div className="flex items-center justify-center gap-2 text-accent">
                  <ShieldCheck size={14} className="md:w-4 md:h-4" />
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em]">100% Accountable Utilization</p>
                </div>
                <p className="text-[8px] md:text-[10px] text-slate-400 font-medium italic px-2">
                  Surplus funds are allocated to emergency school repairs and girl child scholarship funds.
                </p>
              </div>
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-xl md:rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 animate-in fade-in slide-in-from-bottom duration-1000 text-center sm:text-left">
              <Droplets className="text-accent shrink-0 mt-0 sm:mt-1" size={20} />
              <div className="space-y-1">
                <h4 className="font-bold text-accent text-xs sm:text-sm uppercase tracking-widest">Hygiene & Water Priority</h4>
                <p className="text-primary-foreground/70 text-[10px] sm:text-xs font-light leading-relaxed">
                  Every school we adopt is guaranteed safe, filtered drinking water and professionally maintained sanitary blocks for dignity and health.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
