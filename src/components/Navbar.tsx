
"use client";

import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Story', href: '#story' },
    { name: 'The Journey', href: '#impact' },
    { name: 'Our Vision', href: '#purpose' },
    { name: 'Leadership', href: '#team' },
    { name: 'Transparency', href: '#transparency' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 ${isScrolled ? 'pt-4' : 'pt-8'}`}>
      <div className={`mx-auto max-w-7xl transition-all duration-500 rounded-full border flex items-center justify-between px-8 py-3 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-[0_10px_40px_rgba(10,25,47,0.08)] border-white/40' : 'bg-transparent border-transparent'}`}>
        <Logo className={!isScrolled ? "brightness-0 invert" : ""} />
        
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`text-[11px] font-bold uppercase tracking-[0.25em] transition-all hover:text-accent relative group ${isScrolled ? 'text-primary' : 'text-white'}`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>
          <Button 
            variant={isScrolled ? "default" : "secondary"} 
            size="sm" 
            className="px-8 rounded-full h-10 shadow-lg hover:scale-105 transition-transform"
          >
            Donate
          </Button>
        </div>

        <button 
          className={`md:hidden p-2 rounded-full transition-colors ${isScrolled ? 'text-primary hover:bg-slate-100' : 'text-white hover:bg-white/10'}`} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Modern Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-primary flex flex-col items-center justify-center gap-10 p-12 animate-in fade-in zoom-in duration-300">
          <button className="absolute top-10 right-10 text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={32} />
          </button>
          <Logo className="brightness-0 invert mb-12" />
          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-4xl font-headline text-white/90 hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Button variant="secondary" size="lg" className="w-full max-w-xs mt-12 rounded-full h-16 text-lg">
            Sponsor a Child
          </Button>
        </div>
      )}
    </nav>
  );
}
