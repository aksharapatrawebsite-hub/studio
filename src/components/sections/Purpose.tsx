
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Laptop, Sparkles, School, GraduationCap, Users, Droplets, BookOpen, Video, ShieldCheck } from 'lucide-react';

export function Purpose() {
  const pillars = [
    {
      icon: <School className="w-8 h-8" />,
      title: "Infrastructure",
      description: "Safe sanitation, clean toilets, drinking water facilities with filters, and safe learning playgrounds."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Quality Teachers",
      description: "Supporting better teachers for rural schools through specialized tutor and teaching aid support."
    },
    {
      icon: <Laptop className="w-8 h-8" />,
      title: "ETM & Labs",
      description: "Bridging the digital divide with science labs, DIY kits, and modern library support systems."
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Online Education",
      description: "Introduction to online education to ensure rural children keep pace with global standards."
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Learning Resources",
      description: "Providing uniforms, notebooks, textbooks, and support for examination fees."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Holistic Mentorship",
      description: "Monitoring academic performance and attendance to nurture the next generation of leaders."
    }
  ];

  return (
    <section id="purpose" className="py-32 bg-white border-y border-slate-100">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-end mb-24">
          <div className="space-y-8">
            <h2 className="text-xs font-bold text-accent uppercase tracking-[0.5em]">What We Provide</h2>
            <h3 className="font-headline text-5xl md:text-7xl font-bold text-primary leading-tight">Our Strategic <br/> Pillars of Support</h3>
          </div>
          <p className="text-2xl text-slate-500 font-light leading-relaxed max-w-xl">
            We don't just build buildings; we build environments where every child has the inherent right to thrive, regardless of their boundaries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {pillars.map((item, i) => (
            <Card key={i} className="border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 bg-slate-50/50 rounded-[2.5rem] group overflow-hidden">
              <CardContent className="pt-12 p-12 space-y-8">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg group-hover:scale-110">
                  {item.icon}
                </div>
                <div className="space-y-4">
                  <h4 className="font-headline text-2xl font-bold text-primary">{item.title}</h4>
                  <p className="text-slate-500 leading-relaxed font-light text-lg">{item.description}</p>
                </div>
                <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  <ShieldCheck size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Utilized Solely for Cause</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
