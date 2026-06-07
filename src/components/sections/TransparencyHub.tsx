"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { ShieldCheck, FileText, TrendingUp, Users } from 'lucide-react';

export function TransparencyHub() {
  const chartData = [
    { name: 'School Infrastructure', value: 45, color: '#1A5FB4' },
    { name: 'Learning Resources', value: 30, color: '#B45309' },
    { name: 'Child Sponsorship', value: 15, color: '#059669' },
    { name: 'Hygiene & Health', value: 10, color: '#34A8DA' },
  ];

  const features = [
    { icon: <FileText className="w-5 h-5" />, title: "Full Reports", desc: "Publicly visible utilization reports." },
    { icon: <TrendingUp className="w-5 h-5" />, title: "Live Progress", desc: "Real-time updates on projects." },
    { icon: <Users className="w-5 h-5" />, title: "Donor Impact", desc: "Personal tracking of your contribution." },
    { icon: <ShieldCheck className="w-5 h-5" />, title: "Zero Leakage", desc: "100% utilized for the intended cause." }
  ];

  return (
    <section id="transparency" className="py-32 bg-secondary/10">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.4em]">Radical Transparency</h2>
          <h3 className="font-headline text-5xl font-bold text-primary">Trust is our foundation.</h3>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            "Every contribution received will be accounted for transparently and utilized solely for the intended cause."
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          <Card className="lg:col-span-8 shadow-2xl border-none rounded-[2.5rem] bg-white p-6">
            <CardHeader className="pb-10">
              <CardTitle className="font-headline text-3xl font-bold text-primary">Accountable Stewardship</CardTitle>
              <p className="text-muted-foreground text-sm font-light">Distribution of funds across our initial pilot schools.</p>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 40 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={160} 
                      tick={{ fontSize: 12, fontWeight: 600, fill: 'hsl(var(--primary))' }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={40}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid md:grid-cols-4 gap-8 pt-10 border-t border-primary/5">
                {features.map((f, i) => (
                  <div key={i} className="space-y-3">
                    <div className="text-accent">{f.icon}</div>
                    <h5 className="font-bold text-xs uppercase tracking-wider text-primary">{f.title}</h5>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-4 flex flex-col gap-8">
            <Card className="shadow-2xl border-none bg-primary text-white rounded-[2.5rem] p-10 flex-1">
              <div className="space-y-10">
                <div className="space-y-2">
                   <h4 className="font-headline text-3xl font-bold">1 Million Students</h4>
                   <p className="text-sm font-light text-primary-foreground/70">Our ambitious goal for 2027</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] font-bold text-accent">
                    <span>Current Progress</span>
                    <span>12.4%</span>
                  </div>
                  <Progress value={12.4} className="h-4 bg-white/10" />
                  <p className="text-xs font-light text-primary-foreground/60 italic">124,000+ Students already reached through legacy programs.</p>
                </div>

                <div className="pt-8 border-t border-white/10 space-y-6">
                  <h4 className="font-bold text-sm uppercase tracking-widest text-accent">Financial Compliance</h4>
                  <ul className="space-y-4 text-xs font-light text-primary-foreground/80">
                    <li className="flex gap-3">
                       <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                       <span>501(c)(3) Stewardship under AarogyaSeva USA</span>
                    </li>
                    <li className="flex gap-3">
                       <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                       <span>Section 80G NRI Tax Exemptions applied</span>
                    </li>
                    <li className="flex gap-3">
                       <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                       <span>Transparent public ledger dashboard</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="bg-accent text-white rounded-[2rem] p-8 shadow-xl">
               <div className="flex items-center justify-between">
                 <div className="space-y-1">
                   <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Immediate Goal</p>
                   <p className="text-2xl font-headline font-bold">First $1,000</p>
                 </div>
                 <p className="text-3xl font-bold">🎯</p>
               </div>
               <p className="mt-4 text-xs font-light opacity-90 leading-relaxed">
                 Our immediate target by next Friday to kickstart the launch framework.
               </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}