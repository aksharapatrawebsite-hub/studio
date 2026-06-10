
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { extractLeadData } from '@/ai/flows/lead-extraction-flow';
import { generatePoster } from '@/ai/flows/poster-generator-flow';
import { Loader2, Sparkles, Send, UserPlus, Quote, CheckCircle2, Download, Image as ImageIcon, Share2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export function JoinMovement() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingPoster, setIsGeneratingPoster] = useState(false);
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [response, setResponse] = useState<{
    note: string;
    data: any;
  } | null>(null);

  const handleSubmit = async () => {
    if (!query.trim()) return;
    setIsSubmitting(true);
    setResponse(null);
    setPosterUrl(null);

    try {
      // 1. Extract data via AI
      const result = await extractLeadData({ query });
      
      setResponse({
        note: result.personalizedNote,
        data: result.extractedData
      });

      // 2. Save to Firestore (Database)
      if (firestore) {
        addDoc(collection(firestore, 'memberLeads'), {
          ...result.extractedData,
          rawQuery: query,
          personalizedNote: result.personalizedNote,
          createdAt: serverTimestamp(),
        });
      }

      // 3. Generate Poster in background
      setIsGeneratingPoster(true);
      const posterResult = await generatePoster({ name: result.extractedData.name });
      setPosterUrl(posterResult.imageUrl);

    } catch (error) {
      console.error("Error processing join request:", error);
      toast({
        variant: "destructive",
        title: "Registration Error",
        description: "We couldn't process your request. Please try again with more details.",
      });
    } finally {
      setIsSubmitting(false);
      setIsGeneratingPoster(false);
    }
  };

  const handleDownload = () => {
    if (!posterUrl) return;
    const link = document.createElement('a');
    link.href = posterUrl;
    link.download = `Akshara_Patra_Welcome_${response?.data.name || 'Member'}.png`;
    link.click();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'I joined Akshara Patra!',
          text: response?.note || 'I just joined the mission to reach 1 Million students by 2027.',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(response?.note || '');
      toast({
        title: "Note Copied",
        description: "Your personalized welcome note has been copied to the clipboard.",
      });
    }
  };

  return (
    <section id="join" className="py-16 md:py-32 bg-secondary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-left duration-700">
            <div className="space-y-4 md:space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                <UserPlus size={14} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Become a volunteer</span>
              </div>
              <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
                Join the <br/> <span className="text-accent italic font-normal underline decoration-white/10 underline-offset-8">Movement.</span>
              </h2>
              <p className="text-lg sm:text-xl font-light opacity-80 leading-relaxed max-w-xl">
                Ready to contribute to the vision of reaching 1 Million students? Share your details naturally below, and Smt. Revathi Kamath will reach back with a personal note and a custom welcome poster for your social circles.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-accent">How to join:</p>
              <div className="p-6 md:p-8 bg-white/5 rounded-2xl md:rounded-3xl border border-white/10 space-y-4">
                <p className="text-sm md:text-base italic opacity-70">"Simply type something like: Hi, I am Rahul from Bangalore, India. My number is +91 98765 43210 and I want to join Akshara Patra."</p>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right duration-1000 mt-8 lg:mt-0">
            {response ? (
              <div className="space-y-6 md:space-y-8 animate-in zoom-in fade-in duration-500">
                <Card className="border-none shadow-2xl bg-white text-secondary rounded-[2rem] md:rounded-[3rem] overflow-hidden">
                  <div className="bg-accent p-4 md:p-6 flex items-center justify-between text-white">
                    <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                      <CheckCircle2 size={14} /> 
                      Mission Member Pack Generated
                    </span>
                    <Quote size={20} className="opacity-20" />
                  </div>
                  <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
                    <div className="prose prose-blue max-w-none font-headline italic text-base md:text-xl text-primary leading-relaxed whitespace-pre-wrap">
                      {response.note}
                    </div>
                    
                    <div className="flex gap-4">
                      <Button onClick={handleShare} variant="outline" className="flex-1 rounded-xl h-12 text-[9px] md:text-[10px] font-black uppercase tracking-widest border-slate-200">
                        <Share2 className="mr-2 h-4 w-4" /> Share Note
                      </Button>
                    </div>

                    {/* AI Generated Poster Section */}
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                         <h4 className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                           <ImageIcon size={14} className="text-accent" />
                           Your Custom Poster
                         </h4>
                      </div>
                      
                      {isGeneratingPoster ? (
                        <div className="aspect-video bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-3 animate-pulse">
                          <Loader2 className="animate-spin text-accent" />
                          <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Generating...</p>
                        </div>
                      ) : posterUrl ? (
                        <div className="space-y-4">
                          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-slate-100 group">
                            <Image src={posterUrl} alt="Welcome Poster" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                               <Button onClick={handleDownload} variant="secondary" size="sm" className="rounded-full">
                                 <Download className="mr-2 h-4 w-4" /> Download
                               </Button>
                            </div>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-3">
                            <Button onClick={handleDownload} className="flex-1 rounded-xl h-12 text-[10px] font-black uppercase tracking-widest bg-accent hover:bg-accent/90">
                              <Download className="mr-2 h-4 w-4" /> Save Poster
                            </Button>
                            <Button variant="ghost" onClick={() => { setResponse(null); setQuery(''); }} className="flex-1 rounded-xl h-12 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary">
                              New Registration
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-[10px] text-slate-400 italic">Poster generation failed.</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="border-none shadow-2xl bg-white/5 backdrop-blur-xl rounded-[2rem] md:rounded-[3rem] border border-white/10 p-6 sm:p-10 md:p-14 space-y-8 md:space-y-10">
                <div className="space-y-4 text-center">
                  <div className="mx-auto w-12 h-12 md:w-16 md:h-16 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-2 md:mb-4">
                    <Sparkles size={28} className="md:w-[32px] md:h-[32px]" />
                  </div>
                  <h3 className="font-headline text-2xl md:text-3xl font-bold text-white leading-tight">AI Member Registration</h3>
                  <p className="text-xs md:text-sm text-white/70 px-4">Enter your details naturally and receive a personalized welcome pack.</p>
                </div>

                <div className="space-y-6">
                  <Textarea 
                    placeholder="Tell us your name, phone number, state, and country..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="min-h-[140px] md:min-h-[160px] bg-white/5 border-white/10 rounded-2xl focus:ring-accent text-base md:text-lg p-4 md:p-6 placeholder:opacity-30 text-white"
                  />
                  
                  <Button 
                    onClick={handleSubmit}
                    disabled={isSubmitting || !query.trim()}
                    className="w-full h-16 rounded-2xl bg-accent hover:bg-accent/90 text-white font-bold text-base md:text-lg shadow-xl group transition-all"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin mr-3" />
                    ) : (
                      <Send className="mr-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    )}
                    {isSubmitting ? "Generating Pack..." : "Join Akshara Patra"}
                  </Button>
                </div>

                <div className="text-center">
                  <p className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/40 leading-relaxed px-4">
                    AI will extract your details, write a personal note from Smt. Revathi Kamath, and generate your custom poster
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
