
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { extractLeadData } from '@/ai/flows/lead-extraction-flow';
import { Loader2, Sparkles, Send, UserPlus, Quote, CheckCircle2 } from 'lucide-react';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

export function JoinMovement() {
  const [query, setQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [response, setResponse] = useState<{
    note: string;
    data: any;
  } | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = async () => {
    if (!query.trim()) return;
    setIsSubmitting(true);
    setResponse(null);
    setIsSaved(false);

    try {
      // 1. Extract data via AI
      const result = await extractLeadData({ query });
      
      setResponse({
        note: result.personalizedNote,
        data: result.extractedData
      });

      // 2. Save to Firestore (Database)
      const { firestore } = initializeFirebase();
      if (firestore) {
        await addDoc(collection(firestore, 'memberLeads'), {
          ...result.extractedData,
          rawQuery: query,
          personalizedNote: result.personalizedNote,
          createdAt: serverTimestamp(),
        });
        setIsSaved(true);
      }

    } catch (error) {
      console.error("Error processing join request:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="join" className="py-32 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 animate-in fade-in slide-in-from-left duration-700">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                <UserPlus size={14} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Become a Global Champion</span>
              </div>
              <h2 className="font-headline text-5xl md:text-7xl font-bold leading-tight">
                Join the <br/> <span className="text-accent italic font-normal underline decoration-white/10 underline-offset-8">Movement.</span>
              </h2>
              <p className="text-xl font-light opacity-80 leading-relaxed max-w-xl">
                Ready to contribute to the vision of reaching 1 Million students? Share your details naturally below, and Smt. Revathi Kamath will reach back with a personal note of gratitude.
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-sm font-bold uppercase tracking-widest text-accent">How to join:</p>
              <div className="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                <p className="text-base italic opacity-70">"Simply type something like: Hi, I am Rahul from Bangalore, India. My number is +91 98765 43210 and I want to join Akshara Patra."</p>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right duration-1000">
            {response ? (
              <div className="space-y-8 animate-in zoom-in fade-in duration-500">
                <Card className="border-none shadow-2xl bg-white text-secondary rounded-[3rem] overflow-hidden">
                  <div className="bg-accent p-6 flex items-center justify-between text-white">
                    <span className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                      {isSaved ? <CheckCircle2 size={14} /> : null} 
                      {isSaved ? "Information Registered" : "Processing..."}
                    </span>
                    <Quote size={24} className="opacity-20" />
                  </div>
                  <CardContent className="p-12 space-y-8">
                    <div className="prose prose-blue max-w-none font-headline italic text-xl text-primary leading-relaxed whitespace-pre-wrap">
                      {response.note}
                    </div>
                    
                    <div className="pt-8 border-t border-slate-100 grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Extracted Name</p>
                        <p className="font-bold text-secondary">{response.data.name}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Location</p>
                        <p className="font-bold text-secondary">{response.data.state}, {response.data.country}</p>
                      </div>
                    </div>

                    <Button 
                      onClick={() => { setResponse(null); setQuery(''); }} 
                      variant="outline" 
                      className="w-full rounded-2xl h-12 border-slate-200"
                    >
                      Join with another query
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="border-none shadow-2xl bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 p-10 md:p-14 space-y-10">
                <div className="space-y-4 text-center">
                  <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-4">
                    <Sparkles size={32} />
                  </div>
                  <h3 className="font-headline text-3xl font-bold">AI Member Registration</h3>
                  <p className="text-sm opacity-60">Enter your details naturally in the box below.</p>
                </div>

                <div className="space-y-6">
                  <Textarea 
                    placeholder="Tell us your name, phone number, state, and country..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="min-h-[160px] bg-white/5 border-white/10 rounded-2xl focus:ring-accent text-lg p-6 placeholder:opacity-30"
                  />
                  
                  <Button 
                    onClick={handleSubmit}
                    disabled={isSubmitting || !query.trim()}
                    className="w-full h-16 rounded-2xl bg-accent hover:bg-accent/90 text-white font-bold text-lg shadow-xl group transition-all"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin mr-3" />
                    ) : (
                      <Send className="mr-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    )}
                    {isSubmitting ? "Extracting Details..." : "Join Akshara Patra"}
                  </Button>
                </div>

                <div className="text-center">
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40">
                    Your data is secured and stored for manual outreach
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
