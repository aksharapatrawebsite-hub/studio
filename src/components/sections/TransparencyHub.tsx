
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from 'recharts';

export function TransparencyHub() {
  const chartData = [
    { name: 'School Infrastructure', value: 45 },
    { name: 'ETM & Digital Labs', value: 30 },
    { name: 'Student Sponsorship', value: 15 },
    { name: 'Health & Hygiene', value: 10 },
  ];

  return (
    <section id="transparency" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Transparency Hub</h2>
          <h3 className="font-headline text-4xl font-bold">Trust Built on Radical Transparency</h3>
          <p className="text-muted-foreground font-light">
            Every contribution is accounted for. We believe our donors deserve to see exactly where their love and support are going.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 shadow-xl border-none">
            <CardHeader>
              <CardTitle className="font-headline text-2xl font-bold text-primary">Fund Utilization Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={150} tick={{ fontSize: 12 }} />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-xl border-none bg-primary text-white">
            <CardHeader>
              <CardTitle className="font-headline text-2xl font-bold">1 Million Students Goal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-2">
                <div className="flex justify-between text-sm uppercase tracking-widest font-bold opacity-80">
                  <span>Progress to 2027</span>
                  <span>12%</span>
                </div>
                <Progress value={12} className="h-3 bg-white/20" />
                <p className="text-xs font-light opacity-70">120,000+ Students Reached</p>
              </div>

              <div className="pt-8 border-t border-white/10 space-y-4">
                <h4 className="font-bold text-lg uppercase tracking-wider">Tax Benefits</h4>
                <div className="space-y-2 text-sm font-light leading-relaxed text-primary-foreground/80">
                  <p>• 501(c)(3) Status Approved</p>
                  <p>• NRI Tax Exemptions (Section 80G)</p>
                  <p>• Under AarogyaSeva USA Stewardship</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
