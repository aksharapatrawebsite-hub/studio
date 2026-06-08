
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { ShieldCheck, FileText, TrendingUp, Users, ClipboardCheck, Lock } from 'lucide-react';

export function TransparencyHub() {
  const chartData = [
    { name: 'Infrastructure', value: 45, color: '#0A192F' },
    { name: 'Learning Resources', value: 30, color: '#0056B3' },
    { name: 'Child Sponsorship', value: 15, color: '#64748B' },
    { name: 'Administration', value: 10, color: '#CBD5E1' },
  ];

  const features = [
    { icon: <ClipboardCheck size={20} />, title: "Robust M&E", desc: "Follow-ups and monitoring." },
    { icon: <TrendingUp size={20} />, title: "Live Progress", desc: "Real-time updates." },
    { icon: <Users size={20} />, title: "Donor Tracking", desc: "Regular engagement." },
    { icon: <ShieldCheck size={20} />, title: "Zero Leakage", desc: "100% utilized for cause." }
  ];

  return (
    <section id="transparency" className="py-16 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-28 space-y-6 md:space-y-8">
          <h2 className="text-[10px] md:text-[12px] font-bold text-accent uppercase tracking-[0.5em]">Accountable Stewardship</h2>
          <h3 className="font-headline text-4xl md:text-7xl font-bold text-primary italic leading-tight">My Commitment to <br className="hidden md:block" /> Radical Transparency</h3>
          <p className="text-lg md:text-2xl text-slate-500 font-light leading-relaxed">
            Operating under the stewardship of <strong>AarogyaSeva USA</strong> and BHPF, ensuring that every act of compassion builds a stronger, empowered nation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 md:gap-16">
          <Card className="lg:col-span-7 border border-slate-100 shadow-2xl bg-white rounded-3xl md:rounded-[4rem] overflow-hidden">
            <CardHeader className="p-8 md:p-16 bg-slate-50/50 border-b border-slate-100">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <CardTitle className="font-headline text-2xl md:text-4xl font-bold text-primary">Financial Distribution</CardTitle>
                <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-[9px] md:text-[11px] font-black uppercase tracking-widest w-fit">Allocation per School</div>
              </div>
            </CardHeader>
            <CardContent className="p-8 md:p-16">
              <div className="h-[300px] md:h-[400px] w-full mt-4 md:mt-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 30 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={120} 
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#0A192F' }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={30}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-8 md:pt-16 border-t border-slate-100 mt-8 md:mt-12">
                {features.map((f, i) => (
                  <div key={i} className="space-y-3 md:space-y-4 group cursor-default">
                    <div className="text-accent group-hover:scale-125 transition-transform duration-300">
                      {React.cloneElement(f.icon as React.ReactElement, { size: 16, className: "md:w-5 md:h-5" })}
                    </div>
                    <h5 className="font-black text-[9px] md:text-[11px] uppercase tracking-wider text-primary">{f.title}</h5>
                    <p className="text-[9px] md:text-[11px] text-slate-400 leading-tight font-medium">{f.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-5 flex flex-col gap-8 md:gap-10">
            <Card className="border-none bg-secondary text-white rounded-3xl md:rounded-[4rem] shadow-2xl flex-1 flex flex-col justify-center p-8 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="space-y-8 md:space-y-12 relative z-10">
                <div className="space-y-3">
                   <h4 className="font-headline text-3xl md:text-5xl font-bold leading-tight">Institutional Stewardship</h4>
                   <p className="text-[10px] md:text-sm text-accent font-black uppercase tracking-[0.4em]">501(c)(3) Global Governance</p>
                </div>
                
                <div className="space-y-4 md:space-y-5">
                  <div className="flex justify-between text-[11px] md:text-[13px] font-black text-accent uppercase tracking-widest">
                    <span>Accountability Level</span>
                    <span>100% Audit Ready</span>
                  </div>
                  <Progress value={100} className="h-3 md:h-4 bg-white/10" />
                </div>

                <div className="pt-8 md:pt-10 border-t border-white/10 space-y-6 md:space-y-8">
                  <h4 className="font-black text-[11px] md:text-[13px] uppercase tracking-widest text-slate-400">Public Accountability</h4>
                  <ul className="space-y-4 md:space-y-6">
                    <li className="flex gap-4 md:gap-5 text-sm md:text-base font-light text-slate-300">
                       <Lock className="w-5 h-5 md:w-6 md:h-6 text-accent shrink-0" />
                       <span>Functioning under stewardship of AarogyaSeva USA</span>
                    </li>
                    <li className="flex gap-4 md:gap-5 text-sm md:text-base font-light text-slate-300">
                       <FileText className="w-5 h-5 md:w-6 md:h-6 text-accent shrink-0" />
                       <span>Quarterly impact and utilization reports published</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="bg-accent text-white p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-2xl hover:-translate-y-2 transition-transform group border-none">
               <div className="flex items-center justify-between">
                 <div className="space-y-2 md:space-y-3">
                   <p className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.5em] opacity-80">Immediate Milestone</p>
                   <p className="text-2xl md:text-4xl font-headline font-bold">Raise First $1,000</p>
                 </div>
                 <div className="h-14 w-14 md:h-20 md:w-20 rounded-2xl md:rounded-3xl bg-white/20 flex items-center justify-center font-bold text-2xl md:text-4xl group-hover:scale-110 transition-transform shadow-xl">🎯</div>
               </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
