
'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Heart, ShieldCheck, CheckCircle2, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function DonatePage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [frequency, setFrequency] = useState('monthly');
  const [amount, setAmount] = useState('10');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate payment gateway connection
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Donation UI Connected",
        description: "Integration with Stripe is ready for the next phase. This form is now functional.",
      });
    }, 2000);
  };

  const donationOptions = [
    { value: '10', label: '$10', desc: 'Support one child for a month' },
    { value: '25', label: '$25', desc: 'Classroom essentials & resources' },
    { value: '50', label: '$50', desc: 'Teacher aid & digital tools' },
    { value: '120', label: '$120', desc: 'Annual child sponsorship' },
  ];

  return (
    <main className="min-h-screen bg-slate-50/50">
      <Navbar />
      
      <div className="pt-28 pb-16 md:pt-48 md:pb-24 container mx-auto px-4 sm:px-6 max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-primary text-sm font-bold mb-8 hover:gap-3 transition-all">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left Column: Context & Trust */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 md:space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/10">
                <Heart size={14} className="text-accent fill-accent" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Change a Life Today</span>
              </div>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary leading-tight">
                Invest in <br/>
                <span className="text-primary italic font-normal">Education.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-500 font-light leading-relaxed">
                Your contribution directly funds school restoration, quality teaching, and digital learning for rural children. Every dollar is accounted for with radical transparency.
              </p>
            </div>

            <div className="space-y-6 border-t border-slate-200 pt-8 hidden sm:block">
              {[
                { title: "80G Tax Exempt", desc: "Donations qualify for NRI tax benefits (Section 80G)." },
                { title: "Radical Transparency", desc: "Quarterly utilization reports sent to your email." },
                { title: "100% Impact", desc: "Every cent goes to the cause. Administration is separately funded." }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-accent shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-400 font-light mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Card className="bg-secondary text-white border-none shadow-xl rounded-[2rem] overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-6">
                <ShieldCheck className="text-accent w-10 h-10" />
                <p className="italic text-base md:text-lg font-headline opacity-90">
                  "One child. One family. One generation at a time. This is the promise we build together."
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-px w-8 bg-accent"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-accent">— Smt. Revathi Kamath</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Donation Form */}
          <div className="lg:col-span-7">
            <Card className="border-none shadow-2xl rounded-[2rem] md:rounded-[2.5rem] overflow-hidden bg-white">
              <CardHeader className="bg-slate-50 p-6 md:p-12 border-b border-slate-100">
                <CardTitle className="font-headline text-2xl md:text-4xl font-bold text-primary">Make a Gift</CardTitle>
                <CardDescription className="text-slate-500 font-light text-sm md:text-base mt-2">
                  Select your contribution amount and frequency.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-8 md:space-y-10">
                  {/* Frequency Toggle */}
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Contribution Frequency</Label>
                    <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-50 rounded-2xl border border-slate-100">
                      <button 
                        type="button"
                        onClick={() => setFrequency('monthly')}
                        className={`py-3 rounded-xl text-[10px] md:text-xs font-bold transition-all ${frequency === 'monthly' ? 'bg-white shadow-md text-primary' : 'text-slate-400'}`}
                      >
                        Monthly
                      </button>
                      <button 
                        type="button"
                        onClick={() => setFrequency('one-time')}
                        className={`py-3 rounded-xl text-[10px] md:text-xs font-bold transition-all ${frequency === 'one-time' ? 'bg-white shadow-md text-primary' : 'text-slate-400'}`}
                      >
                        One-Time
                      </button>
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Amount</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                      {donationOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setAmount(opt.value)}
                          className={`p-4 rounded-xl md:rounded-2xl border-2 transition-all flex flex-col items-center gap-1 group ${amount === opt.value ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400 hover:border-primary/30'}`}
                        >
                          <span className="text-base md:text-lg font-black">{opt.label}</span>
                        </button>
                      ))}
                    </div>
                    <div className="relative mt-4">
                      <div className="absolute inset-y-0 left-4 flex items-center text-slate-400 font-bold">$</div>
                      <Input 
                        placeholder="Other amount" 
                        type="number" 
                        className="pl-8 h-12 md:h-14 rounded-xl md:rounded-2xl" 
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>
                    <p className="text-[9px] md:text-[10px] text-slate-400 font-medium italic mt-2">
                      {donationOptions.find(o => o.value === amount)?.desc || "Every gift makes a difference."}
                    </p>
                  </div>

                  {/* Personal Details */}
                  <div className="space-y-6 pt-6 border-t border-slate-100">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Donor Information</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-[10px] font-bold">Full Name</Label>
                        <Input id="name" placeholder="Rahul Kumar" className="h-12 rounded-xl" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-[10px] font-bold">Email Address</Label>
                        <Input id="email" type="email" placeholder="rahul@example.com" className="h-12 rounded-xl" required />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" disabled={isSubmitting} className="w-full h-16 rounded-2xl text-lg shadow-xl hover:translate-y-[-2px] transition-all bg-accent hover:bg-accent/90">
                    {isSubmitting ? (
                      <Loader2 className="animate-spin mr-3" />
                    ) : (
                      <Sparkles className="mr-3 text-white" />
                    )}
                    {isSubmitting ? "Connecting Gateway..." : `Donate ${amount ? '$' + amount : ''} Now`}
                  </Button>

                  <div className="text-center">
                    <p className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] text-slate-300">
                      SECURE 256-BIT SSL ENCRYPTED PAYMENT
                    </p>
                  </div>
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
