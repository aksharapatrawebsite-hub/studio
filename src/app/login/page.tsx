
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Lock, ArrowLeft, Loader2, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Hardcoded credentials as requested for the MVP
    if (userId === 'superadmin' && password === 'Akshara_2026') {
      // Set a simple local storage flag for admin session
      localStorage.setItem('admin_auth', 'true');
      toast({
        title: "Access Granted",
        description: "Welcome back to the Akshara Patra Administration.",
      });
      router.push('/admin');
    } else {
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: "Invalid Admin User ID or Password.",
      });
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <Link href="/" className="inline-flex items-center gap-2 text-primary text-sm font-bold mb-8 hover:gap-3 transition-all">
        <ArrowLeft size={16} />
        Back to Website
      </Link>

      <Card className="w-full max-w-md border-none shadow-2xl rounded-[2rem] overflow-hidden bg-white">
        <CardHeader className="bg-secondary text-white p-8 md:p-10 text-center">
          <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4">
            <Lock className="text-accent" size={32} />
          </div>
          <CardTitle className="font-headline text-3xl font-bold">Admin Portal</CardTitle>
          <CardDescription className="text-slate-300 mt-2">
            Secure access for authorized personnel only.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 md:p-10">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="userId" className="text-[10px] font-black uppercase tracking-widest text-slate-400">Admin User ID</Label>
              <Input 
                id="userId" 
                value={userId} 
                onChange={(e) => setUserId(e.target.value)}
                placeholder="Enter User ID" 
                className="h-12 rounded-xl border-slate-100" 
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-slate-400">Password</Label>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="h-12 rounded-xl border-slate-100" 
                required 
              />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold">
              {isLoading ? <Loader2 className="animate-spin mr-2" /> : <ShieldAlert className="mr-2" size={18} />}
              Authenticate Access
            </Button>
          </form>
          <div className="mt-8 text-center">
            <p className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.3em]">
              ENCRYPTED SESSION • AUTHORIZED LOGS
            </p>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
