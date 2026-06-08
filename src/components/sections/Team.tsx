
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail } from 'lucide-react';

export function Team() {
  const team = [
    {
      name: 'Smt. Revathi Kamath',
      role: 'Philanthropist, Environmentalist & Entrepreneur',
      bio: 'Lifelong commitment to social upliftment and ecology, guiding the mission of Akshara-Patra.',
      image: PlaceHolderImages.find(img => img.id === 'revathi-kamath')!
    },
    {
      name: 'Dr. Dayaprasad G Kulkarni',
      role: 'Founder & Director, BHPF',
      bio: 'Public health expert leading grassroots work in North East India and underserved regions.',
      image: PlaceHolderImages.find(img => img.id === 'dr-dayaprasad')!
    },
    {
      name: 'Anita Dasappa',
      role: 'Project Coordinator',
      bio: 'Environmental Engineer with the City of Chicago, building a deeply accountable movement.',
      image: PlaceHolderImages.find(img => img.id === 'anita-dasappa')!
    },
    {
      name: 'Navya Raju',
      role: 'Architect & Sustainability',
      bio: 'Harvard GSD Specialist working on measurable impact and ecological school restoration.',
      image: PlaceHolderImages.find(img => img.id === 'navya-raju')!
    }
  ];

  return (
    <section id="team" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Our Core Team</h2>
          <h3 className="font-headline text-4xl font-bold italic text-primary">The Hands Behind the Movement</h3>
          <p className="text-muted-foreground font-light">
            A diverse collective of visionary leaders, working closely to build an ethical philanthropic movement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <Card key={i} className="border-none shadow-lg group hover:-translate-y-2 transition-transform duration-300 bg-white rounded-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden">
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
                  <p className="text-[10px] font-bold text-accent uppercase tracking-widest leading-tight h-8 flex items-center justify-center">{member.role}</p>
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
