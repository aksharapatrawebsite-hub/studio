
import React from 'react';
import { Logo } from '../Logo';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="bg-white p-2 rounded-xl inline-block">
               <Logo />
            </div>
            <p className="text-primary-foreground/70 font-light leading-relaxed">
              Empowering rural children globally through access to quality education, infrastructure, and learning resources. One child at a time.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline text-xl font-bold">Quick Links</h4>
            <ul className="space-y-4 text-sm font-light text-primary-foreground/70">
              <li><Link href="#story" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="#impact" className="hover:text-white transition-colors">School Restoration</Link></li>
              <li><Link href="#purpose" className="hover:text-white transition-colors">Purpose & Goals</Link></li>
              <li><Link href="#transparency" className="hover:text-white transition-colors">Transparency Hub</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline text-xl font-bold">Contact Us</h4>
            <ul className="space-y-4 text-sm font-light text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-accent" />
                <div>
                  <p>Dr. Daya: 8082188589</p>
                  <p>Anita: 3127858867</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-accent" />
                <div>
                  <p>revathikamath@billionhopes.world</p>
                  <p>drdaya@billionhopes.world</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-accent" />
                <p>38 Spruce Road, East Windsor, NJ 08520</p>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline text-xl font-bold">Donations</h4>
            <p className="text-sm font-light text-primary-foreground/70">
              Donations qualify for NRI Tax Exemptions. Functioning under the stewardship of AarogyaSeva USA.
            </p>
            <div className="pt-4">
              <button className="px-6 py-3 bg-accent text-white rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-primary transition-all shadow-lg">
                Sponsor a Child
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 text-center text-xs font-light text-primary-foreground/50">
          <p>© 2026 Akshara Patra Initiative. A flagship initiative of The Billion Hopes Philanthropic Fund.</p>
        </div>
      </div>
    </footer>
  );
}
