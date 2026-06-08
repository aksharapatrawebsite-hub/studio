
'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserPlus, CheckCircle2, Heart, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function SignupPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate signup process
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Registration Received",
        description: "Thank you for joining Akshara Patra. Our team will reach out to you shortly.",
      });
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-50/50">
      <Navbar />
      
      <div className="pt-32 pb-16 md:pt-48 md:pb-24 container mx-auto px-6 max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-primary text-sm font-bold mb-8 hover:gap-3 transition-all">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8 md:space-y-10">
            <div className="space-y-4 md:space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/10">
                <UserPlus size={14} className="text-accent" />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em]">Become a volunteer</span>
              </div>
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-secondary leading-tight">
                Be a Part of the <br/>
                <span className="text-primary italic font-normal">Transformation.</span>
              </h1>
              <p className="text-base md:text-lg text-slate-500 font-light leading-relaxed">
                Akshara Patra is a collective mission. Whether you have professional skills to offer or a few hours to share, your contribution helps us reach 1 Million students by 2027.
              </p>
            </div>

            <div className="space-y-6 md:space-y-8 pt-2">
              {[
                {
                  title: "Meaningful Impact",
                  desc: "Directly improve school infrastructure and learning environments for rural children."
                },
                {
                  title: "Community of Visionaries",
                  desc: "Work alongside Smt. Revathi Kamath and global leaders in social upliftment."
                },
                {
                  title: "Radical Transparency",
                  desc: "Join an organization where every effort is accounted for and impact is measurable."
                }
              ].map((benefit, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary text-base">{benefit.title}</h4>
                    <p className="text-sm text-slate-400 font-light mt-1">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 md:p-8 bg-secondary rounded-2xl md:rounded-3xl text-white relative overflow-hidden shadow-xl">
               <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
               <Heart className="text-accent mb-4" />
               <p className="italic text-base md:text-lg font-headline opacity-90">
                 "One child. One family. One generation at a time. This is how we build an educated nation."
               </p>
               <p className="text-[9px] md:text-[10px] font-bold text-accent uppercase tracking-widest mt-6">— Smt. Revathi Kamath</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="border-none shadow-2xl rounded-2xl md:rounded-[2.5rem] overflow-hidden bg-white">
              <CardHeader className="bg-slate-50 p-6 md:p-10 border-b border-slate-100">
                <CardTitle className="font-headline text-2xl md:text-3xl font-bold text-primary">Volunteer Registration</CardTitle>
                <CardDescription className="text-slate-500 font-light text-sm md:text-base mt-2">
                  Please fill out the details below to join our volunteer network.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-10">
                <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                  <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-400">First Name</Label>
                      <Input id="firstName" placeholder="Rahul" className="h-12 rounded-xl" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-400">Last Name</Label>
                      <Input id="lastName" placeholder="Kumar" className="h-12 rounded-xl" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-400">Email Address</Label>
                    <Input id="email" type="email" placeholder="rahul@example.com" className="h-12 rounded-xl" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-400">Phone Number</Label>
                    <Input id="phone" placeholder="+91 98765 43210" className="h-12 rounded-xl" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="interests" className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-400">Areas of Interest / Skills</Label>
                    <Textarea 
                      id="interests" 
                      placeholder="E.g., Teaching support, Infrastructure monitoring..." 
                      className="min-h-[120px] rounded-xl p-4"
                    />
                  </div>

                  <Button type="submit" disabled={isSubmitting} className="w-full h-16 rounded-2xl text-lg shadow-xl hover:translate-y-[-2px] transition-all">
                    {isSubmitting ? "Registering..." : "Join the Movement"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
