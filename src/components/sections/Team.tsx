
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail, Phone } from 'lucide-react';

export function Team() {
  const team = [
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
      image: PlaceHolderImages.find(img => img.id === 'naveen-krishna')!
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
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                    <div className="flex gap-4">
                      <button className="p-2 bg-white rounded-full text-primary hover:bg-accent hover:text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </button>
                      <button className="p-2 bg-white rounded-full text-primary hover:bg-accent hover:text-white transition-colors">
                        <Mail className="w-5 h-5" />
                      </button>
                    </div>
                    {member.phone && (
                      <div className="px-4 py-2 bg-white rounded-full text-[10px] font-bold text-primary flex items-center gap-2">
                        <Phone size={12} /> {member.phone}
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-6 space-y-2 text-center">
                  <h4 className="font-headline text-xl font-bold text-primary">{member.name}</h4>
                  <p className="text-[10px] font-bold text-accent uppercase tracking-widest leading-tight h-12 flex items-center justify-center">{member.role}</p>
                  <p className="text-sm text-muted-foreground font-light line-clamp-3">{member.bio}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
