
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { kamathAINarrativeJournal } from '@/ai/flows/kamath-ai-narrative-journal-flow';
import { Loader2, Sparkles, Quote } from 'lucide-react';

export function Journal() {
  const [donorName, setDonorName] = useState('');
  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState<string | null>(null);

  const generateLetter = async () => {
    if (!donorName) return;
    setLoading(true);
    try {
      const result = await kamathAINarrativeJournal({
        donorName,
        projectName: 'Hallegere School Improvement',
        contributionImpact: 'funding a new science lab for rural children'
      });
      setLetter(result.letterContent);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="journal" className="hidden md:block py-24 bg-background scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em]">Personal Engagement</h2>
              <h3 className="font-headline text-4xl font-bold">Revathi Kamath's Narrative Journal</h3>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                Experience a heartfelt update personally crafted for you. Our AI tool captures the unique voice and vision of our founder, Smt. Revathi Kamath, to share the direct impact of your kindness.
              </p>
            </div>
            
            <Card className="border-none shadow-xl overflow-hidden">
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest opacity-70">Enter Your Name</label>
                  <Input 
                    placeholder="E.g., John Doe" 
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="rounded-xl border-primary/20 focus:ring-primary h-12"
                  />
                </div>
                <Button 
                  onClick={generateLetter} 
                  disabled={loading || !donorName}
                  className="w-full rounded-full h-12 text-lg font-medium shadow-lg"
                >
                  {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                  Generate Personal Update
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="relative">
            {letter ? (
              <div className="animate-in fade-in zoom-in duration-500">
                <Card className="border-none shadow-2xl bg-white rounded-3xl relative">
                  <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10 rotate-180" />
                  <CardContent className="p-10">
                    <div className="prose prose-blue max-w-none font-headline italic text-lg text-primary/80 leading-relaxed whitespace-pre-wrap">
                      {letter}
                    </div>
                    <div className="mt-8 pt-6 border-t border-primary/10">
                      <p className="font-bold text-primary">Smt. Revathi Kamath</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">Founder, Akshara Patra</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="aspect-[4/3] bg-primary/5 rounded-3xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center text-center p-8 space-y-4">
                <Sparkles className="w-12 h-12 text-primary/30" />
                <p className="text-muted-foreground font-light">Enter your name to generate a heartfelt update from our founder.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
