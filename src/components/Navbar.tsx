
"use client";

import React, { useState } from 'react';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Visionary Narrative', href: '#story' },
    { name: 'Transformation', href: '#impact' },
    { name: 'Our Pillars', href: '#purpose' },
    { name: 'Transparency', href: '#transparency' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-white border-b border-slate-100 shadow-sm">
      {/* Top utility bar */}
      <div className="hidden md:flex h-9 bg-secondary text-white items-center px-8 text-[9px] font-bold uppercase tracking-[0.2em]">
        <div className="container mx-auto flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-2 opacity-90"><Phone size={10} className="text-accent" /> NRI: +1 808 218 8589</span>
            <span className="flex items-center gap-2 opacity-90"><ShieldCheck size={10} className="text-accent" /> 80G Tax Exempt NRI Donations</span>
          </div>
          <span className="text-accent font-black">Revathi Kamath & Billion Hopes Initiative</span>
        </div>
      </div>

      <div className="container mx-auto px-8 py-4 flex items-center justify-between max-w-7xl">
        <Link href="/" className="hover:opacity-90 transition-opacity">
          <Logo />
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-black uppercase tracking-[0.15em] text-secondary hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Button 
            className="rounded-full px-8 h-12 shadow-lg bg-primary hover:bg-primary/90 text-[11px] font-black"
          >
            Sponsor a Child
          </Button>
        </div>

        <button 
          className="md:hidden p-2 text-secondary" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-white flex flex-col p-10 animate-in fade-in slide-in-from-top duration-300">
          <div className="flex justify-between items-center mb-12">
            <Logo />
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} className="text-secondary" />
            </button>
          </div>
          <div className="flex flex-col gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-2xl font-headline font-bold text-secondary border-b border-slate-100 pb-4"
              >
                {link.name}
              </Link>
            ))}
            <Button className="w-full mt-8 rounded-full h-16 text-lg">
              Sponsor Today
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
