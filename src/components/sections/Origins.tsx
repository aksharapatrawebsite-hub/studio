
"use client";

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, CheckCircle2, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Origins() {
  const whyImg = PlaceHolderImages.find(img => img.id === 'why-akshara-patra');
  const teamPhotos = [
    { id: 'anita-dasappa', name: 'Anitha Dasappa' },
    { id: 'dr-dayaprasad', name: 'Dr. Dayaprasad G Kulkarni' },
    { id: 'navya-raju', name: 'Navya Raju' },
    { id: 'naveen-krishna', name: 'B.R. Naveen Krishna' }
  ].map(member => ({
    ...member,
    img: PlaceHolderImages.find(img => img.id === member.id)
  }));

  const publicShowcase = [
    "Funds received",
    "Projects undertaken",
    "Progress updates",
    "Impact created",
    "Utilization reports"
  ];

  return (
    <section id="origins" className="py-16 md:py-40 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://picsum.photos/seed/globe-pattern/1920/1080')] bg-cover"></div>
      
      <div className="container mx-auto px-6 md:px-8 relative z-10 max-w-7xl">
        <div className="text-center mb-20 md:mb-32 animate-in fade-in slide-in-from-top duration-700">
          <h2 className="text-4xl md:text-8xl font-bold text-accent italic font-headline leading-tight">
            Why Akshara Patra?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-start">
          {/* Left Side: Mission Logic */}
          <div className="space-y-12 animate-in fade-in slide-in-from-left duration-700 text-center md:text-left">
            <div className="space-y-8 md:space-y-12 text-base md:text-2xl font-light leading-relaxed opacity-95">
              <p>
                Over the years, during our visits to rural schools, we have witnessed the difficult realities faced by thousands of children—lack of quality education, inadequate infrastructure, shortage of teachers, absence of libraries and laboratories, poor sanitation facilities, and limited opportunities to realize their true potential.
              </p>
              
              <p>
                Inspired by the remarkable work of Akshaya Patra in feeding millions of children, our vision is to create an educational movement that empowers lakhs of children through access to quality education, learning resources, and a nurturing environment.
              </p>

              <div className="p-8 md:p-14 bg-white/5 border-l-0 md:border-l-8 border-accent rounded-r-3xl mx-auto md:mx-0 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-700"></div>
                <p className="font-bold text-lg md:text-3xl leading-tight md:leading-snug relative z-10">
                  Every contribution received will be accounted for transparently and utilized solely for the intended cause.
                </p>
              </div>

              <div className="pt-12 md:pt-20 border-t border-white/10">
                <div className="space-y-12">
                  <div className="space-y-8">
                    <h4 className="flex items-center justify-center md:justify-start gap-4 text-accent font-black text-[10px] md:text-sm uppercase tracking-[0.4em] mb-6">
                      <ShieldCheck size={20} className="text-accent" /> THE WEBSITE WILL PUBLICLY SHOWCASE:
                    </h4>
                    
                    <div className="flex justify-center md:justify-start">
                      <div className="inline-flex flex-col gap-y-6 text-left">
                        {publicShowcase.map((item, i) => (
                          <div key={i} className="flex items-center gap-5 group">
                            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                              <CheckCircle2 size={14} />
                            </div>
                            <span className="text-sm md:text-lg font-bold tracking-wide opacity-90">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Documentation & Team */}
          <div className="relative animate-in fade-in slide-in-from-right duration-1000 lg:pt-16 mx-auto max-w-[600px] lg:max-w-none space-y-12 md:space-y-24">
            {/* On-site image */}
            <div className="relative aspect-[16/9] rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-[12px] border-white/10 bg-white/5 group">
              {whyImg && (
                <Image 
                  src={whyImg.imageUrl} 
                  alt={whyImg.description}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint={whyImg.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 bg-accent text-white px-4 py-1.5 rounded-lg text-[10px] md:text-xs font-black uppercase tracking-widest shadow-xl">
                ON-SITE DOCUMENTATION
              </div>
            </div>

            {/* Team Showcase */}
            <div className="space-y-8 md:space-y-12 animate-in slide-in-from-bottom duration-1000 delay-500">
              <div className="flex items-center justify-center md:justify-start gap-4 text-accent border-b border-white/10 pb-6">
                <Users size={20} />
                <span className="text-[11px] md:text-sm font-black uppercase tracking-[0.3em]">Our Team on the Ground</span>
              </div>
              <div className="grid grid-cols-4 gap-4 md:gap-8">
                {teamPhotos.map((member, i) => (
                  <div key={member.id} className="space-y-3 group cursor-default">
                    <div className="relative aspect-square rounded-2xl overflow-hidden border-2 md:border-4 border-white/10 group-hover:border-accent transition-colors shadow-2xl bg-white/5">
                      {member.img ? (
                        <Image 
                          src={member.img.imageUrl} 
                          alt={member.name} 
                          fill 
                          className="object-cover transition-transform group-hover:scale-110"
                          data-ai-hint={member.img.imageHint}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-accent/30 font-bold text-[10px]">PHOTO</div>
                      )}
                    </div>
                    <p className="text-[8px] md:text-[11px] font-bold text-center opacity-60 group-hover:opacity-100 transition-opacity uppercase tracking-widest leading-tight">{member.name}</p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] md:text-sm text-slate-400 italic text-center md:text-left leading-relaxed">
                Providing strategic leadership and building sustainable learning ecosystems for the next generation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
