
"use client";

import React, { useState } from 'react';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { 
  Menu, X, Phone, ShieldCheck, Facebook, Instagram, Twitter, 
  ChevronDown, BookOpen, Heart, Users, LineChart, School 
} from 'lucide-react';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { 
      name: 'Who We Are', 
      items: [
        { name: 'About Us', href: '#story', icon: <Users size={14} /> },
        { name: 'Our Vision & Mission', href: '#purpose', icon: <Heart size={14} /> },
        { name: 'Governance & Team', href: '#team', icon: <ShieldCheck size={14} /> },
      ]
    },
    { 
      name: 'Social Works', 
      items: [
        { name: 'School Restoration', href: '#impact', icon: <School size={14} /> },
        { name: 'Infrastructure Support', href: '#purpose', icon: <ShieldCheck size={14} /> },
        { name: 'Digital Learning (ETM)', href: '#purpose', icon: <BookOpen size={14} /> },
      ]
    },
    { 
      name: 'News & Stories', 
      items: [
        { name: 'Impact Stories', href: '#journal', icon: <BookOpen size={14} /> },
        { name: 'Founder\'s Narrative', href: '#journal', icon: <Heart size={14} /> },
      ]
    },
    { 
      name: 'Get Involved', 
      items: [
        { name: 'Become a Volunteer', href: '/signup', icon: <Users size={14} /> },
        { name: 'Join the Movement', href: '#join', icon: <Heart size={14} /> },
      ]
    },
    { 
      name: 'Transparency', 
      items: [
        { name: 'Impact Reports', href: '#transparency', icon: <LineChart size={14} /> },
        { name: 'Financial Distribution', href: '#transparency', icon: <LineChart size={14} /> },
      ]
    },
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
        
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-4">
            {navLinks.map((link) => (
              <DropdownMenu key={link.name}>
                <DropdownMenuTrigger className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.15em] text-secondary hover:text-primary transition-colors outline-none">
                  {link.name}
                  <ChevronDown size={10} className="text-accent" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 mt-2 rounded-xl shadow-2xl border-slate-100 p-2">
                  <DropdownMenuLabel className="text-[10px] uppercase tracking-widest text-slate-400 font-black px-3 py-2">{link.name}</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-slate-50" />
                  {link.items.map((item) => (
                    <DropdownMenuItem key={item.name} asChild className="rounded-lg cursor-pointer focus:bg-primary/5 focus:text-primary py-2.5 px-3">
                      <Link href={item.href} className="flex items-center gap-3">
                        <span className="text-accent">{item.icon}</span>
                        <span className="font-bold text-[10px] tracking-wide">{item.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </div>
          <Button 
            asChild
            className="rounded-full px-8 h-10 shadow-lg bg-accent hover:bg-accent/90 text-[10px] font-black"
          >
            <Link href="/donate">Donate Now</Link>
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
              <div key={link.name} className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent pt-4 border-t border-slate-50">{link.name}</p>
                {link.items.map((item) => (
                  <Link 
                    key={item.name} 
                    href={item.href} 
                    onClick={() => setIsMobileMenuOpen(false)} 
                    className="flex items-center gap-3 text-sm font-bold text-secondary py-2"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            ))}
            <div className="pt-8 flex flex-col gap-4">
              <Button asChild className="w-full h-14 rounded-xl text-base bg-accent hover:bg-accent/90" onClick={() => setIsMobileMenuOpen(false)}>
                <Link href="/donate">Donate Now</Link>
              </Button>
              <Button variant="outline" className="w-full h-14 rounded-xl text-base border-primary/20 text-primary" asChild onClick={() => setIsMobileMenuOpen(false)}>
                <Link href="/signup">Become a volunteer</Link>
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
