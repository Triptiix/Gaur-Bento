/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, ShieldCheck, Phone } from 'lucide-react';
import { PROJECT_DETAILS } from '../data';
import Magnetic from './Magnetic';

interface HeaderProps {
  onOpenInquiryModal: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export default function Header({ onOpenInquiryModal, onNavigateToSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "OVERVIEW", id: "top" },
    { name: "INVESTMENT", id: "calculator" },
    { name: "AMENITIES", id: "amenities" },
    { name: "LOCATION", id: "location-section" },
    { name: "GALLERY", id: "floor-plans" },
    { name: "ABOUT US", id: "closing-cta-section" }
  ];

  const handleLinkClick = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onNavigateToSection(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
        isScrolled 
          ? 'bg-charcoal-950/95 backdrop-blur-luxury shadow-lg border-b border-gold-900/30 py-2 md:py-3' 
          : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center bg-transparent">
        {/* Logo and Brand in elegant Stack matching mockup 1 */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center cursor-pointer group select-none text-center"
          id="brand-logo-container"
        >
          <span className="text-[9px] md:text-[10px] font-sans tracking-[0.3em] text-gold-400 font-normal leading-none block mb-0.5">
            GAUR
          </span>
          <span className="font-serif text-2xl md:text-3xl tracking-[0.1em] text-white font-semibold transition-all duration-300 group-hover:text-gold-400 leading-none">
            BENTO
          </span>
          <span className="text-[7px] md:text-[8px] font-sans tracking-[0.2em] text-gold-500 font-medium mt-1 uppercase whitespace-nowrap block">
            — YAMUNA EXPRESSWAY —
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8" id="desktop-navbar">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="text-[11px] tracking-[0.18em] text-charcoal-350 hover:text-gold-500 transition-colors duration-300 font-semibold cursor-pointer font-sans"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* CTA Button styled as elegant Gold Button with phone icon */}
        <div className="hidden md:flex items-center space-x-5" id="header-cta-container">
          <div className="flex flex-col items-end text-right">
            <span className="text-[8px] text-charcoal-450 tracking-widest leading-none font-mono">RERA REGISTERED</span>
            <span className="text-[10px] text-gold-500 font-mono font-medium tracking-tight flex items-center gap-1 mt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
              {PROJECT_DETAILS.reraNumber}
            </span>
          </div>
          <Magnetic range={80} strength={0.3}>
            <a
              href="tel:+919999988888"
              className="flex items-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 hover:from-gold-500 hover:via-gold-400 hover:to-gold-300 text-charcoal-950 font-sans text-[11px] tracking-widest font-extrabold uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(197,160,89,0.2)] hover:shadow-[0_4px_30px_rgba(197,160,89,0.4)] rounded-sm cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span>CALL NOW</span>
            </a>
          </Magnetic>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center space-x-3">
          <a
            href="tel:+919999988888"
            className="flex items-center space-x-1 px-3 py-2 bg-gold-500 text-charcoal-950 font-sans text-[10px] tracking-wide font-extrabold uppercase transition-all duration-300"
          >
            <Phone className="w-3 h-3 fill-current" />
            <span>CALL NOW</span>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gold-500 hover:text-gold-400 p-1 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden absolute top-full left-0 w-full bg-charcoal-950/98 backdrop-blur-luxury border-b border-gold-900/40 shadow-2xl py-8 px-6 flex flex-col space-y-5"
          id="mobile-navbar-drawer"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="text-left text-xs tracking-widest text-charcoal-200 hover:text-gold-500 transition-colors uppercase font-semibold border-b border-charcoal-900/50 pb-2 cursor-pointer"
            >
              {link.name}
            </button>
          ))}
          <div className="flex justify-between items-center pt-4">
            <div>
              <span className="block text-[8px] text-charcoal-500 tracking-widest uppercase">UP RERA REGISTRATION</span>
              <span className="text-xs font-mono text-gold-500 font-semibold">{PROJECT_DETAILS.reraNumber}</span>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiryModal();
              }}
              className="px-5 py-3 bg-charcoal-900 border border-gold-500/50 hover:bg-gold-500 hover:text-charcoal-900 text-gold-500 font-sans text-xs tracking-widest font-bold uppercase transition-all duration-300 cursor-pointer"
            >
              INVESTOR PORTAL
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
