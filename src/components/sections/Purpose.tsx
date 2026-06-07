import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Laptop, Sparkles, School, GraduationCap, Users, Droplets, BookOpen, Video } from 'lucide-react';

export function Purpose() {
  const pillars = [
    {
      icon: <School className="w-6 h-6" />,
      title: "Infrastructure",
      description: "Safe sanitation, clean toilets, drinking water filters, and safe learning playgrounds."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Quality Teachers",
      description: "Supporting better teachers for rural schools with tutor and teaching aid support."
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "ETM & Labs",
      description: "Bridging the digital divide through labs, DIY kits, and modern library systems."
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: "Online Education",
      description: "Introduction to online resources to ensure rural children keep pace with global standards."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Learning Resources",
      description: "Providing books, notebooks, textbooks, uniforms, and examination fee support."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Mentorship",
      description: "Monitoring academic performance and attendance to nurture community leaders."
    }
  ];

  return (
    <section id="purpose" className="py-24 bg-white border-y border-slate-200">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="text-xs font-bold text-accent uppercase tracking-[0.4em]">Our Delivery</h2>
          <h3 className="font-headline text-4xl md:text-5xl font-bold text-primary">What We Provide</h3>
          <p className="text-lg text-slate-500 font-light">
            We don't just build buildings; we build environments where every child has the inherent right to thrive.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, i) => (
            <Card key={i} className="border border-slate-100 shadow-sm hover:shadow-lg transition-all bg-slate-50/50 rounded-2xl group">
              <CardContent className="pt-8 p-8 space-y-6">
                <div className="text-accent group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h4 className="font-headline text-xl font-bold text-primary">{item.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
