
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Droplets, Laptop, Construction, Pencil, Heart } from 'lucide-react';

export function Purpose() {
  const offerings = [
    {
      icon: <Laptop className="w-8 h-8 text-primary" />,
      title: "ETM Resources",
      description: "Education Technology Materials that bridge the digital divide for rural students."
    },
    {
      icon: <Pencil className="w-8 h-8 text-primary" />,
      title: "DIY Learning Kits",
      description: "Hands-on tools that spark curiosity and practical scientific understanding."
    },
    {
      icon: <Construction className="w-8 h-8 text-primary" />,
      title: "School Infrastructure",
      description: "Building safe playgrounds, functional toilets, and clean drinking water filters."
    },
    {
      icon: <Droplets className="w-8 h-8 text-primary" />,
      title: "Hygiene & Health",
      description: "Ensuring every school has basic amenities to keep children healthy and in school."
    }
  ];

  return (
    <section id="purpose" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Our Purpose</h2>
          <h3 className="font-headline text-4xl font-bold">Every child has an inherent right to quality education.</h3>
          <p className="text-lg text-muted-foreground font-light">
            Regardless of boundaries or economic status, we provide the essential building blocks for learning and human dignity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offerings.map((item, i) => (
            <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="pt-8 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h4 className="font-headline text-xl font-bold">{item.title}</h4>
                  <p className="text-muted-foreground font-light text-sm leading-relaxed">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-primary rounded-[2rem] p-8 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h4 className="font-headline text-3xl md:text-4xl font-bold">The Power of $10</h4>
              <p className="text-lg font-light text-primary-foreground/90">
                For the cost of just two cups of coffee a week, you can adopt a child's entire education. This $10 monthly contribution creates an intergenerational transformation from poverty to empowerment.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white w-full max-w-sm">
                <CardContent className="p-8 text-center space-y-6">
                  <div className="flex justify-center">
                    <Heart className="w-12 h-12 text-accent fill-accent" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-5xl font-bold">$10</p>
                    <p className="text-sm font-medium uppercase tracking-widest opacity-80">Per Month</p>
                  </div>
                  <Button variant="secondary" className="w-full rounded-full bg-white text-primary hover:bg-accent hover:text-white border-none">
                    Start Your Sponsorship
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
