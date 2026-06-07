import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Laptop, Sparkles, School, GraduationCap, ArrowRight } from 'lucide-react';

export function Purpose() {
  const pillars = [
    {
      icon: <School className="w-6 h-6" />,
      title: "Infrastructure",
      description: "Restoring rural schools with clean sanitation, drinking water, and safe learning spaces."
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Scholarships",
      description: "Sustained USD $5–10 monthly investment covers fees, uniforms, and books for vulnerable children."
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "ETM Resources",
      description: "Bridging the digital divide through labs, DIY kits, and modern library systems."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Mentorship",
      description: "Holistic tracking of academic performance and attendance to nurture future community leaders."
    }
  ];

  return (
    <section id="purpose" className="py-24 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="text-xs font-bold text-accent uppercase tracking-[0.4em]">Strategic Pillars</h2>
          <h3 className="font-headline text-4xl font-bold text-primary">An Institutional Movement.</h3>
          <p className="text-lg text-slate-500 font-light">
            Inspired by the scale of Akshaya Patra, our framework ensures every child has the right to quality education through a nurturing and accountable environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {pillars.map((item, i) => (
            <Card key={i} className="border border-slate-200 shadow-sm hover:shadow-md transition-all bg-white rounded-none">
              <CardContent className="pt-8 p-6 space-y-6">
                <div className="text-accent">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h4 className="font-headline text-xl font-bold text-primary">{item.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-primary text-white p-10 md:p-16 rounded-lg relative overflow-hidden">
          <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <h4 className="font-headline text-4xl font-bold">The Intergenerational Investment</h4>
              <p className="text-xl font-light text-slate-300 leading-relaxed">
                A contribution of just <strong>$10 per month</strong> — less than a cup of coffee each week — sustained over ten years, becomes a legacy. Literacy improves livelihoods. Education strengthens health. Opportunity restores dignity.
              </p>
              <div className="flex items-center gap-6 pt-4">
                 <div className="flex -space-x-2">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="h-10 w-10 rounded-full border-2 border-primary bg-slate-400 overflow-hidden relative">
                       <Image src={`https://picsum.photos/seed/supporter${i}/100/100`} alt="Supporter" fill className="object-cover" />
                     </div>
                   ))}
                 </div>
                 <p className="text-sm font-medium text-slate-400">Join 120+ institutional champions</p>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-end">
               <Button size="lg" className="w-full h-16 bg-accent hover:bg-accent/90 text-white rounded-md text-lg font-bold shadow-lg">
                 Sponsor a Child <ArrowRight className="ml-2" />
               </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}