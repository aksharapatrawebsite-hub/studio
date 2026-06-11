import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Laptop, Sparkles, School, Users, BookOpen, Video, ShieldCheck } from 'lucide-react';

export function Purpose() {
  const pillars = [
    {
      icon: <School className="w-5 h-5" />,
      title: "Infrastructure",
      description: "Safe sanitation, clean toilets, drinking water with filters, and safe playgrounds."
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Quality Teachers",
      description: "Supporting rural schools through specialized tutor and teaching aid support."
    },
    {
      icon: <Laptop className="w-5 h-5" />,
      title: "ETM & Labs",
      description: "Bridging the digital divide with science labs, DIY kits, and library support."
    },
    {
      icon: <Video className="w-5 h-5" />,
      title: "Online Education",
      description: "Introduction to online education to keep pace with global standards."
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Learning Resources",
      description: "Providing uniforms, notebooks, textbooks, and examination fee support."
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Holistic Mentorship",
      description: "Monitoring performance and attendance to nurture the next generation."
    }
  ];

  return (
    <section id="purpose" className="py-20 bg-white border-y border-slate-100">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 items-end mb-12 text-center md:text-left">
          <div className="space-y-4">
            <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.5em]">What We Provide</h2>
            <h3 className="font-headline text-3xl md:text-5xl font-bold text-primary leading-tight">Our Strategic <br/> Pillars of Support</h3>
          </div>
          <p className="text-lg text-slate-500 font-light leading-relaxed max-w-xl mx-auto md:mx-0">
            We don't just build buildings; we build environments where every child has the inherent right to thrive, regardless of their boundaries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, i) => (
            <Card key={i} className="border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 bg-slate-50/30 rounded-2xl group overflow-hidden">
              <CardContent className="p-6 space-y-4 text-center md:text-left">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm mx-auto md:mx-0">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h4 className="font-headline text-lg font-bold text-primary">{item.title}</h4>
                  <p className="text-slate-500 leading-relaxed font-light text-sm">{item.description}</p>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  <ShieldCheck size={12} />
                  <span className="text-[8px] font-bold uppercase tracking-widest text-primary">Utilized for Cause</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
