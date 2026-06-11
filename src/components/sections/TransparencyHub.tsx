
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { ShieldCheck, FileText, TrendingUp, Users, ClipboardCheck, Target, Heart } from 'lucide-react';

export function TransparencyHub() {
  const chartData = [
    { name: 'Infrastructure', value: 45, color: '#0A192F' },
    { name: 'Learning Resources', value: 30, color: '#0056B3' },
    { name: 'Child Sponsorship', value: 15, color: '#64748B' },
    { name: 'Administration', value: 10, color: '#CBD5E1' },
  ];

  const features = [
    { icon: <ClipboardCheck size={18} />, title: "Robust M&E", desc: "Constant monitoring." },
    { icon: <TrendingUp size={18} />, title: "Live Progress", desc: "Real-time updates." },
    { icon: <Users size={18} />, title: "Donor Tracking", desc: "Full transparency." },
    { icon: <ShieldCheck size={18} />, title: "Zero Leakage", desc: "100% utilized." }
  ];

  return (
    <section id="transparency" className="py-12 md:py-32 bg-white scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="max-w-4xl mx-auto text-center mb-10 md:mb-28 space-y-4 md:space-y-8">
          <h2 className="text-[9px] md:text-[12px] font-bold text-accent uppercase tracking-[0.4em] md:tracking-[0.5em]">Accountable Stewardship</h2>
          <h3 className="font-headline text-3xl sm:text-5xl md:text-7xl font-bold text-primary italic leading-tight">My Commitment to <br className="hidden md:block" /> Radical Transparency</h3>
          <p className="text-sm md:text-2xl text-slate-500 font-light leading-relaxed px-2">
            Operating under the stewardship of the <strong>AarogyaSeva Foundation</strong>, ensuring that every act of compassion builds a stronger, empowered nation through institutional accountability.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 md:gap-16">
          <Card className="lg:col-span-7 border border-slate-100 shadow-xl bg-white rounded-2xl md:rounded-[4rem] overflow-hidden flex flex-col">
            <CardHeader className="p-6 md:p-16 bg-slate-50/50 border-b border-slate-100">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-3">
                <CardTitle className="font-headline text-xl md:text-4xl font-bold text-primary">Resource Distribution</CardTitle>
                <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-[9px] md:text-[11px] font-black uppercase tracking-widest w-fit">Allocation Focus</div>
              </div>
            </CardHeader>
            <CardContent className="p-6 md:p-16 flex-1 flex flex-col">
              <div className="h-[250px] md:h-[400px] w-full mt-2 md:mt-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={100} 
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#0A192F' }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '0.75rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-6 pt-8 border-t border-slate-100 mt-auto md:grid-cols-4 md:pt-16">
                {features.map((f, i) => (
                  <div key={i} className="space-y-2 group cursor-default">
                    <div className="text-accent group-hover:scale-110 transition-transform duration-300">
                      {f.icon}
                    </div>
                    <h5 className="font-black text-[9px] md:text-[10px] uppercase tracking-wider text-primary">{f.title}</h5>
                    <p className="text-[8px] md:text-[9px] text-slate-400 leading-tight font-medium">{f.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-5 flex flex-col gap-6 md:gap-10">
            {/* Immediate Milestone Card */}
            <Card className="border-none bg-secondary text-white rounded-2xl md:rounded-[4rem] shadow-xl flex-1 flex flex-col justify-center p-6 sm:p-10 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 md:w-48 md:h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="space-y-6 md:space-y-12 relative z-10">
                <div className="space-y-2">
                   <h4 className="font-headline text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">The Power of Ten</h4>
                   <p className="text-[10px] md:text-sm text-accent font-black uppercase tracking-[0.3em] md:tracking-[0.4em]">Current Phase: Founding Members</p>
                </div>
                
                <div className="space-y-4 md:space-y-6">
                  <div className="flex justify-between text-[10px] md:text-[13px] font-black text-accent uppercase tracking-widest">
                    <span>Milestone Progress</span>
                    <span>100 Visionaries Needed</span>
                  </div>
                  <Progress value={25} className="h-3 md:h-4 bg-white/10" />
                  <p className="text-[10px] md:text-xs text-slate-400 font-light italic text-right">Join the first 100 pioneers to commit to this mission.</p>
                </div>

                <div className="pt-8 md:pt-10 border-t border-white/10 space-y-6 md:space-y-8">
                  <h4 className="font-black text-[10px] md:text-[13px] uppercase tracking-widest text-slate-400">Impact Roadmap</h4>
                  <ul className="space-y-4 md:space-y-6">
                    <li className="flex gap-4 md:gap-5 text-sm md:text-base font-light text-slate-300">
                       <Target className="w-5 h-5 md:w-6 md:h-6 text-accent shrink-0" />
                       <span className="leading-snug">Goal: Build a community of 100 dedicated supporters</span>
                    </li>
                    <li className="flex gap-4 md:gap-5 text-sm md:text-base font-light text-slate-300">
                       <Heart className="w-5 h-5 md:w-6 md:h-6 text-accent shrink-0" />
                       <span className="leading-snug">Focus: Launching the next phase of ETM Labs</span>
                    </li>
                    <li className="flex gap-4 md:gap-5 text-sm md:text-base font-light text-slate-300">
                       <FileText className="w-5 h-5 md:w-6 md:h-6 text-accent shrink-0" />
                       <span className="leading-snug">Reporting: Transparent utilization updates for all founding members</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="bg-accent text-white p-6 md:p-12 rounded-2xl md:rounded-[3rem] shadow-xl hover:-translate-y-1 transition-transform group border-none">
               <div className="flex items-center justify-between">
                 <div className="space-y-1 md:space-y-3">
                   <p className="text-[9px] md:text-[12px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] opacity-80">Strategic Goal</p>
                   <p className="text-xl md:text-4xl font-headline font-bold">Community Milestone</p>
                 </div>
                 <div className="h-12 w-12 md:h-20 md:w-20 rounded-xl md:rounded-3xl bg-white/20 flex items-center justify-center font-bold text-xl md:text-4xl group-hover:scale-110 transition-transform shadow-lg">🎯</div>
               </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
