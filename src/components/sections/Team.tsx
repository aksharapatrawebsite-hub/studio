
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail, Phone } from 'lucide-react';

export function Team() {
  const team = [
    {
      name: 'Manu Gowda',
      role: 'Lead Member, Akshara Patra',
      bio: 'Manu Gowda is an entrepreneur, educationist, environmentalist, and social changemaker committed to creating a greener, more sustainable, and knowledge-driven society. He is actively involved in educational initiatives, lake rejuvenation, afforestation, and community development projects, inspiring people to contribute towards environmental conservation and social responsibility. Through his leadership, vision, and dedication to public service, Manu continues to drive positive change for present and future generations.',
      image: PlaceHolderImages.find(img => img.id === 'manu-gowda')!
    },
    {
      name: 'Anitha Dasappa',
      role: 'Chief Operating Officer (COO)',
      bio: 'Environmental Engineer with over 25 years of experience across both the government and non-government sectors. She is a dedicated education advocate committed to advancing equitable opportunities and empowering communities through education, guided by the belief that it is a powerful driver of social transformation and sustainable development. Working alongside founder Mrs. Revathi Kamath, she provides strategic leadership in expanding educational initiatives.',
      image: PlaceHolderImages.find(img => img.id === 'anita-dasappa')!,
      phone: '+1 (312) 785-8867'
    },
    {
      name: 'Dr. Dayaprasad G Kulkarni',
      role: 'Founder and Director of AarogyaSeva and The Billion Hopes Philanthropic Fund',
      bio: 'Public health expert and visionary leader dedicated to grassroots social transformation and universal healthcare access across underserved regions.',
      image: PlaceHolderImages.find(img => img.id === 'dr-dayaprasad')!
    },
    {
      name: 'Navya Raju',
      role: 'Architect & Sustainability',
      bio: 'Harvard GSD Specialist working on measurable impact and ecological school restoration.',
      image: PlaceHolderImages.find(img => img.id === 'navya-raju')!
    },
    {
      name: 'B.R. Naveen Krishna',
      role: 'Education Innovator & Growth Leader',
      bio: 'With 16+ years of experience, B.R. Naveen Krishna is deeply committed to reimagining education for the 21st century. He creates future-ready learning ecosystems that combine human values and digital innovation to unlock the full potential of every child, collaborating globally to address educational inequity through sustainable, scalable solutions.',
      image: PlaceHolderImages.find(img => img.id === 'naveen-krishna')!,
      phone: '+91 98862 86834'
    }
  ];

  return (
    <section id="team" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Our Core Team</h2>
          <h3 className="font-headline text-4xl font-bold italic text-primary">The Hands Behind the Movement</h3>
          <p className="text-muted-foreground font-light text-sm">
            A diverse collective of visionary leaders, working closely to build an ethical philanthropic movement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {team.map((member, i) => (
            <Card key={i} className="border-none shadow-lg group hover:-translate-y-1 transition-transform duration-300 bg-white rounded-2xl overflow-hidden flex flex-col">
              <CardContent className="p-0 flex flex-col h-full">
                <div className="relative aspect-square overflow-hidden shrink-0">
                  {member.image ? (
                    <Image 
                      src={member.image.imageUrl} 
                      alt={member.name} 
                      fill 
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      data-ai-hint={member.image.imageHint}
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300 uppercase tracking-widest font-black text-[10px]">Photo</div>
                  )}
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                    <div className="flex gap-1.5">
                      <button className="p-1 bg-white rounded-full text-primary hover:bg-accent hover:text-white transition-colors">
                        <Linkedin className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1 bg-white rounded-full text-primary hover:bg-accent hover:text-white transition-colors">
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {member.phone && (
                      <div className="px-2 py-1 bg-white rounded-full text-[8px] font-bold text-primary flex items-center gap-1 shadow-sm">
                        <Phone size={8} /> {member.phone}
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-4 space-y-1.5 text-center flex-1 flex flex-col">
                  <h4 className="font-headline text-base font-bold text-primary leading-tight">{member.name}</h4>
                  <p className="text-[8px] font-bold text-accent uppercase tracking-widest leading-tight min-h-8 flex items-center justify-center">{member.role}</p>
                  <p className="text-[10px] text-muted-foreground font-light line-clamp-3 flex-1">{member.bio}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
