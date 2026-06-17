
'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Heart, ShieldCheck, CheckCircle2, ArrowLeft, Loader2, Sparkles, Globe, CreditCard, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function DonatePage() {
  const { toast } = useToast();
  const db = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1); // 1: Details, 2: Payment Redirect
  const [paymentRegion, setPaymentRegion] = useState<'indian' | 'international' | null>(null);
  const [amount, setAmount] = useState('10');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  // Update default amount when region changes
  const handleRegionSelect = (region: 'indian' | 'international') => {
    setPaymentRegion(region);
    setAmount(region === 'indian' ? '500' : '10');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentRegion) {
      toast({
        variant: "destructive",
        title: "Selection Required",
        description: "Please choose between Indian or International payments.",
      });
      return;
    }

    if (paymentRegion === 'indian' && Number(amount) < 500) {
      toast({
        variant: "destructive",
        title: "Minimum Amount",
        description: "The minimum donation for Indian payments is ₹500.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      if (db) {
        // Capture data in Firestore before redirecting
        await addDoc(collection(db, 'donationLeads'), {
          ...formData,
          amount,
          currency: paymentRegion === 'indian' ? 'INR' : 'USD',
          paymentRegion,
          status: 'pending',
          createdAt: serverTimestamp(),
        });
      }
      setStep(2);
    } catch (error) {
      console.error("Error saving donation lead:", error);
      toast({
        variant: "destructive",
        title: "System Error",
        description: "Could not initiate donation. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPresets = () => {
    if (paymentRegion === 'indian') {
      return [
        { value: '500', label: '500' },
        { value: '1000', label: '1000' },
        { value: '2000', label: '2000' },
        { value: '5000', label: '5000' },
      ];
    }
    return [
      { value: '10', label: '10' },
      { value: '25', label: '25' },
      { value: '50', label: '50' },
      { value: '120', label: '120' },
    ];
  };

  const currencySymbol = paymentRegion === 'indian' ? '₹' : '$';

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
                <span className="text-primary italic font-normal">Children's Education.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-500 font-light leading-relaxed">
                Your contribution directly funds school restoration, quality teaching, and digital learning for rural children. Every gift is accounted for with radical transparency.
              </p>
            </div>

            <div className="space-y-6 border-t border-slate-200 pt-8 hidden sm:block">
              {[
                { title: "80G Tax Exempt", desc: "Donations qualify for Indian tax benefits (Section 80G)." },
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
                  "Education is more than academics. It builds confidence, creates opportunities, and empowers children to shape their own future."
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
                <CardTitle className="font-headline text-2xl md:text-4xl font-bold text-primary">
                  {step === 1 ? "Make a Gift" : "Proceed to Payment"}
                </CardTitle>
                <CardDescription className="text-slate-500 font-light text-sm md:text-base mt-2">
                  {step === 1 
                    ? "Fill in your details to initiate your contribution." 
                    : "Your information is securely recorded. Choose your gateway to complete the gift."}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-12">
                {step === 1 ? (
                  <form onSubmit={handleDetailsSubmit} className="space-y-8 md:space-y-10">
                    {/* Payment Region Selection */}
                    <div className="space-y-4">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Payment Region</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => handleRegionSelect('indian')}
                          className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${paymentRegion === 'indian' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400 hover:border-primary/20'}`}
                        >
                          <CreditCard size={24} />
                          <span className="text-xs font-bold uppercase">Indian Payments</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRegionSelect('international')}
                          className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${paymentRegion === 'international' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400 hover:border-primary/20'}`}
                        >
                          <Globe size={24} />
                          <span className="text-xs font-bold uppercase">International</span>
                        </button>
                      </div>
                    </div>

                    {/* Amount Selection */}
                    <div className={`space-y-4 transition-all duration-300 ${!paymentRegion ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Amount ({paymentRegion === 'indian' ? 'INR' : 'USD'})</Label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                        {getPresets().map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setAmount(opt.value)}
                            className={`p-4 rounded-xl md:rounded-2xl border-2 transition-all flex flex-col items-center gap-1 group ${amount === opt.value ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400 hover:border-primary/30'}`}
                          >
                            <span className="text-base md:text-lg font-black">{currencySymbol}{opt.label}</span>
                          </button>
                        ))}
                      </div>
                      <div className="relative mt-4">
                        <div className="absolute inset-y-0 left-4 flex items-center text-slate-400 font-bold">{currencySymbol}</div>
                        <Input 
                          placeholder="Other amount" 
                          type="number" 
                          className="pl-8 h-12 md:h-14 rounded-xl md:rounded-2xl" 
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                        />
                      </div>
                      {paymentRegion === 'indian' && <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Minimum donation: ₹500</p>}
                    </div>

                    {/* Personal Details */}
                    <div className="space-y-6 pt-6 border-t border-slate-100">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Donor Information</Label>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-[10px] font-bold">Full Name</Label>
                          <Input id="name" value={formData.name} onChange={handleInputChange} placeholder="Rahul Kumar" className="h-12 rounded-xl" required />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="email" className="text-[10px] font-bold">Email Address</Label>
                            <Input id="email" value={formData.email} onChange={handleInputChange} type="email" placeholder="rahul@example.com" className="h-12 rounded-xl" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone" className="text-[10px] font-bold">Phone Number</Label>
                            <Input id="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 98765 43210" className="h-12 rounded-xl" required />
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button type="submit" disabled={isSubmitting} className="w-full h-16 rounded-2xl text-lg shadow-xl hover:translate-y-[-2px] transition-all bg-accent hover:bg-accent/90">
                      {isSubmitting ? (
                        <Loader2 className="animate-spin mr-3" />
                      ) : (
                        <Sparkles className="mr-3 text-white" />
                      )}
                      {isSubmitting ? "Initiating..." : `Next: Finalize Payment`}
                    </Button>
                  </form>
                ) : (
                  <div className="space-y-10 py-4 animate-in fade-in zoom-in duration-500">
                    <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 space-y-6">
                      <div className="flex items-center gap-4 text-primary">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                          {paymentRegion === 'indian' ? <CreditCard /> : <Globe />}
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">Region: {paymentRegion === 'indian' ? 'Domestic (India)' : 'International'}</h4>
                          <p className="text-sm text-slate-400 uppercase font-black tracking-widest">Amount: {currencySymbol}{amount}</p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-slate-500 leading-relaxed italic">
                        "Your intent is recorded. Proceeding will take you to our secure payment gateway partner."
                      </p>
                    </div>

                    <div className="space-y-4">
                      {paymentRegion === 'indian' ? (
                        <div className="grid gap-4">
                          <Button asChild className="w-full h-16 rounded-2xl bg-[#0070e0] hover:bg-[#0070e0]/90 text-white font-bold text-lg">
                            <a href="#" className="flex items-center justify-center gap-3">
                              Pay via Razorpay <ExternalLink size={18} />
                            </a>
                          </Button>
                          <Button asChild variant="outline" className="w-full h-16 rounded-2xl border-slate-200 text-slate-500 font-bold">
                            <a href="#" className="flex items-center justify-center gap-3">
                              Pay via Cashfree <ExternalLink size={18} />
                            </a>
                          </Button>
                        </div>
                      ) : (
                        <Button asChild className="w-full h-16 rounded-2xl bg-primary text-white font-bold text-lg shadow-xl">
                          <a href="#" className="flex items-center justify-center gap-3">
                            Open International Payment Link <ExternalLink size={18} />
                          </a>
                        </Button>
                      )}
                      
                      <button 
                        onClick={() => setStep(1)}
                        className="w-full text-center text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-primary transition-colors mt-4"
                      >
                        Edit Information
                      </button>
                    </div>

                    <div className="text-center pt-4">
                      <p className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] text-slate-300">
                        SECURE 256-BIT SSL ENCRYPTED CONNECTION
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
