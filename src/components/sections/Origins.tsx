
"use client";

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, CheckCircle2, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Origins() {
  const teamPhotos = [
    { id: 'anita-dasappa', name: 'Anitha' },
    { id: 'dr-dayaprasad', name: 'Dayaprasad' },
    { id: 'navya-raju', name: 'Navya' },
    { id: 'naveen-krishna', name: 'Naveen' }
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
    <section id="origins" className="py-16 md:py-32 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://picsum.photos/seed/globe-pattern/1920/1080')] bg-cover"></div>
      
      <div className="container mx-auto px-6 md:px-8 relative z-10 max-w-7xl">
        {/* Centered Title */}
        <div className="text-center mb-16 md:mb-24 animate-in fade-in slide-in-from-top duration-700">
          <h2 className="text-4xl md:text-7xl font-bold text-accent italic font-headline leading-tight">
            Why Akshara Patra?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-start">
          {/* Left Column: Write-up */}
          <div className="space-y-12 animate-in fade-in slide-in-from-left duration-700">
            <div className="space-y-8 text-base md:text-xl font-light leading-relaxed opacity-95">
              <p>
                Over the years, during our visits to rural schools, we have witnessed the difficult realities faced by thousands of children—lack of quality education, inadequate infrastructure, shortage of teachers, absence of libraries and laboratories, poor sanitation facilities, and limited opportunities to realize their true potential.
              </p>
              
              <p>
                Inspired by the remarkable work of Akshaya Patra in feeding millions of children, our vision is to create an educational movement that empowers lakhs of children through access to quality education, learning resources, and a nurturing environment.
              </p>

              <div className="p-6 md:p-8 bg-white/5 border-l-4 border-accent rounded-r-2xl">
                <p>
                  Under the leadership of <strong>Revathi Kamath Madam</strong>, mother of Nithin Kamath and Nikhil Kamath of Zerodha, and in collaboration with <strong>Anitha Dasappa, Dr. Dayaprasad, Navya Raju and Naveen Krishna</strong>, and in association & support of <strong>Billion Hopes Trust</strong>, which has been serving society for the past 14 years, we aim to build a transparent and scalable platform for educational transformation.
                </p>
              </div>

              {/* Enhanced side-by-side Commitment and Showcase Block */}
              <div className="pt-12 border-t border-white/10">
                <div className="grid md:grid-cols-12 gap-8 lg:gap-16 items-start">
                  {/* Commitment Side */}
                  <div className="md:col-span-5 space-y-6">
                    <p className="text-lg font-headline italic text-accent">Our commitment is simple:</p>
                    <p className="font-bold text-base md:text-lg border-y border-white/10 py-6 leading-relaxed">
                      Every contribution received will be accounted for transparently and utilized solely for the intended cause.
                    </p>
                  </div>

                  {/* Showcase Side */}
                  <div className="md:col-span-7 space-y-8">
                    <div className="space-y-6">
                      <h4 className="flex items-center gap-3 text-accent font-black text-[10px] md:text-xs uppercase tracking-widest">
                        <ShieldCheck size={16} className="text-accent" /> The website will publicly showcase:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        {publicShowcase.map((item, i) => (
                          <div key={i} className="flex items-center gap-3 group">
                            <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                              <CheckCircle2 size={10} />
                            </div>
                            <span className="text-[11px] font-bold tracking-wide opacity-90">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-6 border-t border-white/5">
                      <p className="text-sm md:text-base font-headline italic opacity-80 leading-relaxed text-slate-300">
                        "Together, we can bring hope, opportunity, and a brighter future to thousands of children."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Image and Team */}
          <div className="relative animate-in fade-in slide-in-from-right duration-1000 lg:pt-16">
            <div className="relative aspect-[1200/600] rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl border-[4px] md:border-[8px] border-white/10 bg-white/5 group mb-12">
              <Image 
                src="https://lh3.googleusercontent.com/d/1WHJ7dcT-UDajlTrpqfC7FtwTjKyf31kj" 
                alt="Smt. Revathi Kamath Visiting Rural Schools"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 bg-accent text-white px-3 py-1 rounded text-[8px] font-black uppercase tracking-widest shadow-lg">
                On-Site documentation
              </div>
            </div>

            <div className="space-y-6 animate-in slide-in-from-bottom duration-1000 delay-500">
              <div className="flex items-center gap-3 text-accent border-b border-white/10 pb-4">
                <Users size={16} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our Team on the Ground</span>
              </div>
              <div className="grid grid-cols-4 gap-3 md:gap-4">
                {teamPhotos.map((member, i) => (
                  <div key={member.id} className="space-y-2 group cursor-default">
                    <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-white/10 group-hover:border-accent transition-colors shadow-lg bg-white/5">
                      {member.img ? (
                        <Image 
                          src={member.img.imageUrl} 
                          alt={member.name} 
                          fill 
                          className="object-cover transition-transform group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-accent/30 font-bold text-[8px]">PHOTO</div>
                      )}
                    </div>
                    <p className="text-[8px] md:text-[9px] font-bold text-center opacity-60 group-hover:opacity-100 transition-opacity uppercase tracking-widest">{member.name}</p>
                  </div>
                ))}
              </div>
              <p className="text-[9px] md:text-[10px] text-slate-400 italic text-center md:text-left">
                Providing strategic leadership and building sustainable learning ecosystems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
