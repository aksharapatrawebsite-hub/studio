
"use client";

import React, { useState } from 'react';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Heart, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'My Vision', href: '#story' },
    { name: 'Restoration Timeline', href: '#impact' },
    { name: 'Strategic Pillars', href: '#purpose' },
    { name: 'Transparency Hub', href: '#transparency' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-white border-b border-slate-100 shadow-sm">
      {/* Top utility bar */}
      <div className="hidden md:flex h-10 bg-secondary text-white items-center justify-center px-6 text-[10px] font-bold uppercase tracking-[0.3em]">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Phone size={10} className="text-accent" /> NRI Inquiries: +1 808 218 8589</span>
            <span className="flex items-center gap-2"><ShieldCheck size={10} className="text-accent fill-accent" /> 80G Tax Exempt NRI Donations</span>
          </div>
          <span className="text-accent animate-pulse">Official Launch: June 12, 2026</span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Button 
            variant="default" 
            className="px-10 rounded-full h-14 shadow-xl bg-primary hover:bg-primary/90 text-sm"
          >
            Sponsor a Child
          </Button>
        </div>

        <button 
          className="md:hidden p-2 text-secondary" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-white flex flex-col p-8 animate-in fade-in slide-in-from-top duration-300">
          <div className="flex justify-between items-center mb-12">
            <Logo />
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={36} className="text-secondary" />
            </button>
          </div>
          <div className="flex flex-col gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-2xl font-headline font-bold text-secondary"
              >
                {link.name}
              </Link>
            ))}
            <Button variant="default" size="lg" className="w-full mt-8 rounded-full h-16 text-lg">
              Sponsor Today
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
