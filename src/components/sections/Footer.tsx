
import React from 'react';
import { Logo } from '../Logo';
import { Facebook, Instagram, Mail, Phone, MapPin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-primary text-white border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Logo className="invert brightness-0" />
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              Advancing rural education and infrastructure through institutionalized stewardship and radical transparency.
            </p>
            <div className="flex gap-3">
              <Link href="#" className="w-9 h-9 rounded-md bg-white/5 flex items-center justify-center hover:bg-accent transition-colors border border-white/10">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link href="#" className="w-9 h-9 rounded-md bg-white/5 flex items-center justify-center hover:bg-accent transition-colors border border-white/10">
                <Instagram className="w-4 h-4" />
              </Link>
              <Link href="#" className="w-9 h-9 rounded-md bg-white/5 flex items-center justify-center hover:bg-accent transition-colors border border-white/10">
                <Twitter className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-widest text-accent">Strategic Links</h4>
            <ul className="space-y-3 text-sm font-light text-slate-400">
              <li><Link href="#story" className="hover:text-white transition-colors">Visionary Narrative</Link></li>
              <li><Link href="#impact" className="hover:text-white transition-colors">School restoration</Link></li>
              <li><Link href="#purpose" className="hover:text-white transition-colors">Strategic Pillars</Link></li>
              <li><Link href="#transparency" className="hover:text-white transition-colors">Reports & Compliance</Link></li>
            </ul>
          </div>

          <div className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-widest text-accent">Contact Center</h4>
            <ul className="space-y-4 text-sm font-light text-slate-400">
              <li className="flex items-start gap-3">
                <Phone className="w-3.5 h-3.5 mt-1 text-slate-500" />
                <div>
                  <p className="font-bold text-white/90">Anitha Dasappa (COO)</p>
                  <p>+1 (312) 785-8867</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-3.5 h-3.5 mt-1 text-slate-500" />
                <p>revathikamath@billionhopes.world</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-3.5 h-3.5 mt-1 text-slate-500" />
                <p>East Windsor, NJ 08520</p>
              </li>
            </ul>
          </div>

          <div className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-widest text-accent">Philanthropy</h4>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Donations qualify for NRI Tax Exemptions (Section 80G). Stewardship by AarogyaSeva USA.
            </p>
            <div className="pt-2">
              <Button asChild className="w-full py-3 bg-accent text-white rounded-md font-bold text-xs uppercase tracking-widest hover:bg-accent/90 transition-all shadow-md">
                <Link href="/donate">Sponsor a Child</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-[10px] font-medium text-slate-600 uppercase tracking-widest">
          <p>© 2026 Akshara Patra Initiative. Led by Smt. Revathi Kamath.</p>
        </div>
      </div>
    </footer>
  );
}
