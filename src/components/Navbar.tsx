
"use client";

import React, { useState } from 'react';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { 
  Menu, X, Phone, ShieldCheck, Facebook, Instagram, Twitter, 
  ChevronDown, BookOpen, Heart, Users, School 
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
        { name: 'About Us', href: '/who-we-are#story', icon: <Users size={14} /> },
        { name: 'Vision & Mission', href: '/who-we-are#purpose', icon: <Heart size={14} /> },
        { name: 'Core Team', href: '/who-we-are#team', icon: <ShieldCheck size={14} /> },
      ]
    },
    { 
      name: 'Social Works', 
      items: [
        { name: 'Hallegere Village School', href: '/social-works', icon: <School size={14} /> },
        { name: 'Besagara Halli Village School', href: '/social-works#besagarahalli', icon: <School size={14} /> },
        { name: 'Naganayakanahalli Village School', href: '/social-works#naganayakanahalli', icon: <School size={14} /> },
      ]
    },
    { 
      name: 'News & Stories', 
      items: [
        { name: 'Founder\'s Narrative', href: '/news-and-stories', icon: <Heart size={14} /> },
        { name: 'AI Narrative Journal', href: '/news-and-stories#journal', icon: <BookOpen size={14} /> },
      ]
    },
    { 
      name: 'Get Involved', 
      items: [
        { name: 'Become a Member', href: '/get-involved', icon: <Users size={14} /> },
        { name: 'Volunteer Sign-up', href: '/signup', icon: <Heart size={14} /> },
      ]
    },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-white border-b border-slate-100 shadow-sm">
      {/* Top Bar - Optimized height and font size for legibility */}
      <div className="flex h-10 md:h-14 bg-secondary text-white items-center px-4 md:px-8 text-[11px] md:text-[13px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em]">
        <div className="container mx-auto flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-3 md:gap-10">
            <span className="flex items-center gap-1.5 md:gap-2 opacity-95">
              <Phone size={12} className="text-accent md:w-[14px]" /> <span className="hidden xs:inline">+1 (312) 785-8867</span><span className="xs:hidden">Call Us</span>
            </span>
            <div className="hidden sm:flex items-center gap-6">
              <span className="flex items-center gap-2 opacity-95">
                <ShieldCheck size={13} className="text-accent" /> 80G Tax Exempt
              </span>
              <span className="flex items-center gap-2 opacity-95">
                <ShieldCheck size={13} className="text-accent" /> FCRA Registered
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-accent font-black hidden lg:block tracking-widest text-[10px]">Quality education is every child's right</span>
            <div className="flex items-center gap-3 md:border-l md:border-white/20 md:pl-4 md:ml-1">
              <Link href="#" className="hover:text-accent transition-colors"><Facebook size={14} className="md:w-[15px]" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Instagram size={14} className="md:w-[15px]" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Twitter size={14} className="md:w-[15px]" /></Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-2 md:py-4 flex items-center justify-between max-w-7xl">
        <Link href="/" className="hover:opacity-90 transition-opacity scale-75 xs:scale-85 md:scale-95 origin-left">
          <Logo />
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-4">
            {navLinks.map((link) => (
              <DropdownMenu key={link.name}>
                <DropdownMenuTrigger className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-secondary hover:text-primary transition-colors outline-none">
                  {link.name}
                  <ChevronDown size={11} className="text-accent" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64 mt-2 rounded-xl shadow-2xl border-slate-100 p-2">
                  <DropdownMenuLabel className="text-[11px] uppercase tracking-widest text-slate-400 font-black px-3 py-2">{link.name}</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-slate-50" />
                  {link.items.map((item) => (
                    <DropdownMenuItem key={item.name} asChild className="rounded-lg cursor-pointer focus:bg-primary/5 focus:text-primary py-3 px-3">
                      <Link href={item.href} className="flex items-center gap-3">
                        <span className="text-accent">{item.icon}</span>
                        <span className="font-bold text-[12px] tracking-wide">{item.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </div>
          <Button 
            asChild
            className="rounded-full px-8 h-10 shadow-lg bg-accent hover:bg-accent/90 text-[10px] font-black uppercase tracking-widest"
          >
            <Link href="/donate">Donate Today</Link>
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden p-2 text-secondary hover:bg-slate-50 rounded-lg transition-colors" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-white flex flex-col p-6 animate-in fade-in slide-in-from-top duration-300">
          <div className="flex justify-between items-center mb-8">
            <Logo className="scale-75 xs:scale-90 origin-left" />
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-3 bg-slate-50 rounded-full">
              <X size={28} className="text-secondary" />
            </button>
          </div>
          <div className="flex flex-col gap-2 overflow-y-auto no-scrollbar pb-10">
            {navLinks.map((link) => (
              <div key={link.name} className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent pt-6 border-t border-slate-100">{link.name}</p>
                <div className="grid grid-cols-1 gap-1">
                  {link.items.map((item) => (
                    <Link 
                      key={item.name} 
                      href={item.href} 
                      onClick={() => setIsMobileMenuOpen(false)} 
                      className="flex items-center gap-4 text-base font-bold text-secondary py-3 px-2 hover:bg-slate-50 rounded-xl transition-colors"
                    >
                      <span className="text-accent/50">{item.icon}</span>
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-8 flex flex-col gap-4">
              <Button asChild className="w-full h-16 rounded-2xl text-base bg-accent hover:bg-accent/90" onClick={() => setIsMobileMenuOpen(false)}>
                <Link href="/donate">Donate Today</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
