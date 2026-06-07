
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail } from 'lucide-react';

export function Team() {
  const team = [
    {
      name: 'Smt. Revathi Kamath',
      role: 'Founder & Visionary',
      bio: 'Visionary leader dedicated to nation-building through grassroots education.',
      image: PlaceHolderImages.find(img => img.id === 'revathi-kamath')!
    },
    {
      name: 'Navya Raju',
      role: 'Architect & Sustainability Specialist',
      bio: 'Harvard Graduate School of Design (2025). Specializes in ecological restoration.',
      image: PlaceHolderImages.find(img => img.id === 'navya-raju')!
    },
    {
      name: 'Dr. Dayaprasad G Kulkarni',
      role: 'Founder & Director, BHPF',
      bio: 'Public health expert with two decades of global experience in social impact.',
      image: PlaceHolderImages.find(img => img.id === 'dr-dayaprasad')!
    },
    {
      name: 'Anita Dasappa',
      role: 'Project Coordinator',
      bio: 'Environmental Engineer with the City of Chicago and dedicated community lead.',
      image: PlaceHolderImages.find(img => img.id === 'anita-dasappa')!
    }
  ];

  return (
    <section id="team" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Our Core Team</h2>
          <h3 className="font-headline text-4xl font-bold italic">The Hands Behind the Movement</h3>
          <p className="text-muted-foreground font-light">
            A diverse collective of visionary leaders, architects, and health experts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <Card key={i} className="border-none shadow-lg group hover:-translate-y-2 transition-transform duration-300">
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden rounded-t-xl">
                  <Image 
                    src={member.image.imageUrl} 
                    alt={member.name} 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={member.image.imageHint}
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button className="p-2 bg-white rounded-full text-primary hover:bg-accent hover:text-white transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-white rounded-full text-primary hover:bg-accent hover:text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-2 text-center">
                  <h4 className="font-headline text-xl font-bold text-primary">{member.name}</h4>
                  <p className="text-xs font-bold text-accent uppercase tracking-widest">{member.role}</p>
                  <p className="text-sm text-muted-foreground font-light line-clamp-2">{member.bio}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
