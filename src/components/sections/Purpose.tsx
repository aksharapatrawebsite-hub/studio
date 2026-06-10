
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Laptop, Sparkles, School, Users, BookOpen, Video, ShieldCheck } from 'lucide-react';

export function Purpose() {
  const pillars = [
    {
      icon: <School className="w-6 h-6" />,
      title: "Infrastructure",
      description: "Safe sanitation, clean toilets, drinking water facilities with filters, and safe learning playgrounds."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Quality Teachers",
      description: "Supporting better teachers for rural schools through specialized tutor and teaching aid support."
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "ETM & Labs",
      description: "Bridging the digital divide with science labs, DIY kits, and modern library support systems."
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: "Online Education",
      description: "Introduction to online education to ensure rural children keep pace with global standards."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Learning Resources",
      description: "Providing uniforms, notebooks, textbooks, and support for examination fees."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Holistic Mentorship",
      description: "Monitoring academic performance and attendance to nurture the next generation of leaders."
    }
  ];

  return (
    <section id="purpose" className="py-24 bg-white border-y border-slate-100">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-end mb-16 text-center md:text-left">
          <div className="space-y-6">
            <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em]">What We Provide</h2>
            <h3 className="font-headline text-4xl md:text-6xl font-bold text-primary leading-tight">Our Strategic <br/> Pillars of Support</h3>
          </div>
          <p className="text-xl text-slate-500 font-light leading-relaxed max-w-xl mx-auto md:mx-0">
            We don't just build buildings; we build environments where every child has the inherent right to thrive, regardless of their boundaries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, i) => (
            <Card key={i} className="border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 bg-slate-50/50 rounded-3xl group overflow-hidden">
              <CardContent className="pt-10 p-10 space-y-6 text-center md:text-left">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-md mx-auto md:mx-0">
                  {item.icon}
                </div>
                <div className="space-y-3">
                  <h4 className="font-headline text-xl font-bold text-primary">{item.title}</h4>
                  <p className="text-slate-500 leading-relaxed font-light text-base">{item.description}</p>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  <ShieldCheck size={14} />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-primary">Utilized Solely for Cause</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
