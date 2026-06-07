"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { ShieldCheck, FileText, TrendingUp, Users, ClipboardCheck } from 'lucide-react';

export function TransparencyHub() {
  const chartData = [
    { name: 'Infrastructure', value: 45, color: '#0A192F' },
    { name: 'Learning Resources', value: 30, color: '#0056B3' },
    { name: 'Child Sponsorship', value: 15, color: '#64748B' },
    { name: 'Administration', value: 10, color: '#CBD5E1' },
  ];

  const features = [
    { icon: <ClipboardCheck className="w-4 h-4" />, title: "Robust M&E", desc: "Structured follow-ups and monitoring." },
    { icon: <TrendingUp className="w-4 h-4" />, title: "Live Progress", desc: "Real-time updates on school restoration." },
    { icon: <Users className="w-4 h-4" />, title: "Donor Tracking", desc: "Regular engagement and follow-ups." },
    { icon: <ShieldCheck className="w-4 h-4" />, title: "Zero Leakage", desc: "100% utilized for the intended cause." }
  ];

  return (
    <section id="transparency" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-xs font-bold text-accent uppercase tracking-[0.4em]">Measurable Impact</h2>
          <h3 className="font-headline text-4xl font-bold text-primary italic text-center">Accountable Stewardship</h3>
          <p className="text-slate-500 font-light leading-relaxed">
            Operating under the stewardship of <strong>AarogyaSeva USA</strong> and The Billion Hopes Philanthropic Fund, with a commitment to integrity and Measurable Impact.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <Card className="lg:col-span-7 border border-slate-200 shadow-sm bg-white rounded-2xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl font-bold text-primary">Financial Distribution</CardTitle>
              <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Allocation per pilot school</p>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={140} 
                      tick={{ fontSize: 11, fontWeight: 500, fill: '#64748B' }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-slate-100">
                {features.map((f, i) => (
                  <div key={i} className="space-y-2">
                    <div className="text-accent">{f.icon}</div>
                    <h5 className="font-bold text-[10px] uppercase tracking-wider text-primary">{f.title}</h5>
                    <p className="text-[10px] text-slate-400 leading-tight">{f.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <Card className="border-none bg-primary text-white rounded-2xl shadow-lg flex-1 flex flex-col justify-center p-8">
              <div className="space-y-8">
                <div className="space-y-1">
                   <h4 className="font-headline text-3xl font-bold">Visible Change</h4>
                   <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Ethics & Integrity</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-bold text-accent uppercase tracking-widest">
                    <span>Accountability Level</span>
                    <span>100%</span>
                  </div>
                  <Progress value={100} className="h-2 bg-white/10" />
                </div>

                <div className="pt-6 border-t border-white/10 space-y-4">
                  <h4 className="font-bold text-[10px] uppercase tracking-widest text-slate-400">Governance</h4>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-xs font-light text-slate-300">
                       <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                       <span>501(c)(3) Stewardship under AarogyaSeva USA</span>
                    </li>
                    <li className="flex gap-3 text-xs font-light text-slate-300">
                       <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                       <span>Structured M&E for measurable outcomes</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="bg-accent text-white p-6 rounded-2xl">
               <div className="flex items-center justify-between">
                 <div className="space-y-1">
                   <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Immediate Milestone</p>
                   <p className="text-xl font-headline font-bold">Raise First $1,000</p>
                 </div>
                 <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center font-bold">🎯</div>
               </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
