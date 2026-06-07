import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Laptop, Heart, Sparkles, School, GraduationCap } from 'lucide-react';

export function Purpose() {
  const pillars = [
    {
      icon: <School className="w-8 h-8" />,
      title: "School Betterment",
      description: "Complete infrastructure restoration—from toilets and water filters to modern playgrounds and classrooms."
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Child Sponsorship",
      description: "USD $5–10 per child per month ensures economic vulnerability never stands in a child's way."
    },
    {
      icon: <Laptop className="w-8 h-8" />,
      title: "Learning Resources",
      description: "Bridging the digital divide with ETM labs, DIY kits, and library support for rural schools."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Holistic Mentorship",
      description: "Attendance tracking and academic performance monitoring to nurture future leaders."
    }
  ];

  return (
    <section id="purpose" className="py-32 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-end mb-20">
          <div className="max-w-2xl space-y-6">
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.4em]">Why Akshara Patra?</h2>
            <h3 className="font-headline text-5xl font-bold text-primary leading-tight">
              An educational movement <br/> built on trust.
            </h3>
          </div>
          <p className="text-xl text-muted-foreground font-light leading-relaxed border-l-2 border-accent/20 pl-8">
            Inspired by the scale of Akshaya Patra, our vision is to create an educational movement that empowers lakhs of children through access to quality education.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {pillars.map((item, i) => (
            <Card key={i} className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 group bg-white rounded-[2rem]">
              <CardContent className="pt-10 p-8 space-y-8">
                <div className="w-20 h-20 rounded-3xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
                  {item.icon}
                </div>
                <div className="space-y-4">
                  <h4 className="font-headline text-2xl font-bold text-primary">{item.title}</h4>
                  <p className="text-muted-foreground font-light leading-relaxed">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-primary rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 rounded-full bg-white/10 text-accent text-xs font-bold uppercase tracking-widest">
                The Power of $10
              </div>
              <h4 className="font-headline text-4xl md:text-5xl font-bold leading-tight">
                Less than a cup of coffee <br/> a week.
              </h4>
              <p className="text-xl font-light text-primary-foreground/80 leading-relaxed">
                A contribution of just <strong>$10 per month</strong>, sustained over ten years, becomes a life-altering investment. It radiates outward—to parents, siblings, and future generations.
              </p>
              <div className="flex items-center gap-6">
                 <div className="flex -space-x-3">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="h-12 w-12 rounded-full border-2 border-primary bg-white/10 backdrop-blur-sm overflow-hidden relative">
                       <Image src={`https://picsum.photos/seed/${i+10}/100/100`} alt="Supporter" fill className="object-cover" />
                     </div>
                   ))}
                 </div>
                 <p className="text-sm font-medium text-accent">Join 120+ active champions</p>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <Card className="bg-white text-primary w-full max-w-md rounded-[2.5rem] shadow-3xl overflow-hidden border-none">
                <CardContent className="p-12 text-center space-y-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10">
                    <Heart className="w-10 h-10 text-accent fill-accent" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-6xl font-bold tracking-tighter">$10</p>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent opacity-80">Per Month</p>
                  </div>
                  <p className="text-muted-foreground text-sm font-light">Annual sponsorship model available for consistent impact.</p>
                  <Button size="lg" className="w-full rounded-full h-16 text-lg font-bold bg-primary text-white hover:bg-accent transition-all shadow-xl">
                    Sponsor a Child Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}