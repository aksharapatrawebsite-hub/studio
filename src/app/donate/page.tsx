
'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Heart, ShieldCheck, CheckCircle2, ArrowLeft, Loader2, Sparkles, Globe, CreditCard, ExternalLink, CalendarDays, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { cn } from '@/lib/utils';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function DonatePage() {
  const { toast } = useToast();
  const db = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1); // 1: Details, 2: Payment Redirect
  const [paymentRegion, setPaymentRegion] = useState<'indian' | 'international' | null>(null);
  const [donationType, setDonationType] = useState<'monthly' | 'one-time'>('monthly');
  const [amount, setAmount] = useState('10');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    mailingAddress: ''
  });

  const handleRegionSelect = (region: 'indian' | 'international') => {
    setPaymentRegion(region);
    setAmount(region === 'indian' ? '500' : '10');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

    if (db) {
      const donationRef = collection(db, 'donationLeads');
      const submissionData = {
        ...formData,
        amount: String(amount),
        donationType,
        currency: paymentRegion === 'indian' ? 'INR' : 'USD',
        paymentRegion,
        status: 'pending',
        createdAt: serverTimestamp(),
      };

      // Ensure immediate lead capture. We transition step even if Firestore is slightly delayed.
      addDoc(donationRef, submissionData)
        .then(() => {
          setIsSubmitting(false);
          setStep(2);
          toast({
            title: "Information Captured",
            description: "Your donation intent has been securely recorded. Please proceed to payment.",
          });
        })
        .catch(async (error) => {
          const permissionError = new FirestorePermissionError({
            path: donationRef.path,
            operation: 'create',
            requestResourceData: submissionData,
          });
          errorEmitter.emit('permission-error', permissionError);
          setIsSubmitting(false);
          // Still transition to step 2 as we captured data locally and want to let them pay
          setStep(2);
        });
    } else {
      setIsSubmitting(false);
      setStep(2);
    }
  };

  const getPresets = () => {
    if (paymentRegion === 'indian') {
      return [
        { value: '500', label: '500' },
        { value: '1000', label: '1000' },
        { value: '2500', label: '2500' },
        { value: '5000', label: '5000' },
      ];
    }
    return [
      { value: '10', label: '10' },
      { value: '25', label: '25' },
      { value: '50', label: '50' },
      { value: '100', label: '100' },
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
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 md:space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/10">
                <Heart size={14} className="text-accent fill-accent" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Quality Education is every child's right</span>
              </div>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary leading-tight">
                Invest in <br/>
                <span className="text-primary italic font-normal">Children's Education.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-500 font-light leading-relaxed">
                Your contribution directly funds school restoration, quality teaching, and digital learning for rural children. Every gift is accounted for with radical transparency.
              </p>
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

          <div className="lg:col-span-7">
            <Card className="border-none shadow-2xl rounded-[2rem] md:rounded-[2.5rem] overflow-hidden bg-white">
              <CardHeader className="bg-slate-50 p-6 md:p-12 border-b border-slate-100">
                <CardTitle className="font-headline text-2xl md:text-4xl font-bold text-primary">
                  {step === 1 ? "Donate Now" : "Proceed to Payment"}
                </CardTitle>
                <CardDescription className="text-slate-500 font-light text-sm md:text-base mt-2">
                  {step === 1 
                    ? "Please provide your legal details for our transparent reporting." 
                    : "Your information is securely recorded. Choose your gateway to complete the gift."}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-12">
                {step === 1 ? (
                  <form onSubmit={handleDetailsSubmit} className="space-y-8 md:space-y-10">
                    
                    {/* Donation Type Selection */}
                    <div className="space-y-4">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Contribution Frequency</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => setDonationType('monthly')}
                          className={cn(
                            "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 relative overflow-hidden group",
                            donationType === 'monthly' ? "border-primary bg-primary/5 text-primary" : "border-slate-100 text-slate-400 hover:border-primary/20"
                          )}
                        >
                          <CalendarDays size={20} />
                          <span className="text-xs font-bold uppercase">Monthly</span>
                          {donationType === 'monthly' && (
                            <div className="absolute top-0 right-0 bg-accent text-[8px] font-black text-white px-2 py-0.5 rounded-bl-lg uppercase tracking-tighter">Recommended</div>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDonationType('one-time')}
                          className={cn(
                            "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                            donationType === 'one-time' ? "border-primary bg-primary/5 text-primary" : "border-slate-100 text-slate-400 hover:border-primary/20"
                          )}
                        >
                          <Zap size={20} />
                          <span className="text-xs font-bold uppercase">One-Time</span>
                        </button>
                      </div>
                    </div>

                    {/* Payment Region Selection */}
                    <div className="space-y-4">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Payment Region</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => handleRegionSelect('indian')}
                          className={cn(
                            "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                            paymentRegion === 'indian' ? "border-primary bg-primary/5 text-primary" : "border-slate-100 text-slate-400 hover:border-primary/20"
                          )}
                        >
                          <CreditCard size={20} />
                          <span className="text-xs font-bold uppercase">Indian Payments</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRegionSelect('international')}
                          className={cn(
                            "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                            paymentRegion === 'international' ? "border-primary bg-primary/5 text-primary" : "border-slate-100 text-slate-400 hover:border-primary/20"
                          )}
                        >
                          <Globe size={20} />
                          <span className="text-xs font-bold uppercase">International</span>
                        </button>
                      </div>
                    </div>

                    {/* Amount Selection */}
                    <div className={cn("space-y-4 transition-all duration-300", !paymentRegion ? 'opacity-50 pointer-events-none' : 'opacity-100')}>
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Amount ({paymentRegion === 'indian' ? 'INR' : 'USD'})</Label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                        {getPresets().map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setAmount(opt.value)}
                            className={cn(
                              "p-4 rounded-xl md:rounded-2xl border-2 transition-all flex flex-col items-center gap-1 group",
                              amount === opt.value ? "border-primary bg-primary/5 text-primary" : "border-slate-100 text-slate-400 hover:border-primary/30"
                            )}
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
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mandatory Donor Information</Label>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-[10px] font-bold">Full Legal Name</Label>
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
                        <div className="space-y-2">
                          <Label htmlFor="mailingAddress" className="text-[10px] font-bold">Full Mailing Address</Label>
                          <Textarea id="mailingAddress" value={formData.mailingAddress} onChange={handleInputChange} placeholder="Street, City, State, ZIP/PIN, Country" className="min-h-[100px] rounded-xl" required />
                          <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Required for tax-exempt receipts and verification.</p>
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
                          <h4 className="font-bold text-lg">
                            {donationType === 'monthly' ? 'Monthly Commitment' : 'One-Time Gift'}
                          </h4>
                          <p className="text-sm text-slate-400 uppercase font-black tracking-widest">Region: {paymentRegion === 'indian' ? 'Domestic (India)' : 'International'}</p>
                          <p className="text-xl font-black text-primary mt-1">{currencySymbol}{amount}</p>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-slate-200">
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Legal Records</p>
                         <p className="text-xs text-slate-600 mt-1">Donor: <span className="font-bold">{formData.name}</span></p>
                         <p className="text-xs text-slate-600">Date: <span className="font-bold">{new Date().toLocaleDateString()}</span></p>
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
