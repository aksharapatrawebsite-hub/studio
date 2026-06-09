
"use client";

import React, { useState } from 'react';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, ShieldCheck, Facebook, Instagram, Twitter } from 'lucide-react';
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
      <div className="hidden md:flex h-8 bg-secondary text-white items-center px-4 md:px-8 text-[8px] font-bold uppercase tracking-[0.2em]">
        <div className="container mx-auto flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-4 md:gap-6">
            <span className="flex items-center gap-2 opacity-90">
              <Phone size={9} className="text-accent" /> +1 (312) 785-8867
            </span>
            <span className="flex items-center gap-2 opacity-90">
              <ShieldCheck size={9} className="text-accent" /> 80G Tax Exempt
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-accent font-black hidden lg:block">Quality education is every child's right</span>
            <div className="flex items-center gap-3 border-l border-white/10 pl-4 ml-2">
              <Link href="#" className="hover:text-accent transition-colors"><Facebook size={10} /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Instagram size={10} /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Twitter size={10} /></Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-2 md:py-3 flex items-center justify-between max-w-7xl">
        <Link href="/" className="hover:opacity-90 transition-opacity scale-90 md:scale-100 origin-left">
          <Logo />
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-[9px] font-black uppercase tracking-[0.15em] text-secondary hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Button 
            className="rounded-full px-6 h-10 shadow-lg bg-primary hover:bg-primary/90 text-[10px] font-black"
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
        <div className="md:hidden fixed inset-0 z-[60] bg-white flex flex-col p-6 animate-in fade-in slide-in-from-top duration-300">
          <div className="flex justify-between items-center mb-10">
            <Logo />
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
              <X size={28} className="text-secondary" />
            </button>
          </div>
          <div className="flex flex-col gap-4 overflow-y-auto">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-lg font-headline font-bold text-secondary border-b border-slate-50 pb-4"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-4">
              <Button asChild className="w-full h-14 rounded-xl text-base" onClick={() => setIsMobileMenuOpen(false)}>
                <Link href="/signup">Become a volunteer</Link>
              </Button>
              <Button variant="outline" className="w-full h-14 rounded-xl text-base" onClick={() => setIsMobileMenuOpen(false)}>
                Sponsor Program
              </Button>
            </div>
            <div className="pt-8 flex justify-center gap-8 border-t border-slate-100 mt-auto pb-8">
              <Link href="#" className="text-primary"><Facebook size={24} /></Link>
              <Link href="#" className="text-primary"><Instagram size={24} /></Link>
              <Link href="#" className="text-primary"><Twitter size={24} /></Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
