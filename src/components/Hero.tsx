/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ShieldCheck, Download, Award, ArrowRight, Plane, MapPin, Sparkles, Check } from 'lucide-react';
import { PROJECT_DETAILS } from '../data';
import ProgressiveImage from './ProgressiveImage';
import GaurBentoVisualShowcase from './GaurBentoVisualShowcase';
import Magnetic from './Magnetic';
import FloatingParticles from './FloatingParticles';
import FramerMotionParticles from './FramerMotionParticles';

interface HeroProps {
  onOpenInquiryModal: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    }
  }
};

const titleLineVariants: any = {
  hidden: { y: "110%" },
  visible: {
    y: 0,
    transition: {
      duration: 1.25,
      ease: [0.16, 1, 0.3, 1],
    }
  }
};

export default function Hero({ onOpenInquiryModal, onNavigateToSection }: HeroProps) {
  const { scrollY } = useScroll();
  
  // High-fidelity dynamic multi-stage parallax transforms
  // Slower background movement (positive drift means it lags behind/lingers, translating down)
  const yBg = useTransform(scrollY, [0, 800], [0, 180]);
  const scaleBg = useTransform(scrollY, [0, 800], [1, 1.05]);
  const rotateBg = useTransform(scrollY, [0, 800], [0, 1.5]);

  // Foreground elements drift upwards on scroll (negative drift means they move faster than standard scroll)
  const yFgLeft = useTransform(scrollY, [0, 800], [0, -70]);
  const yFgRight = useTransform(scrollY, [0, 800], [0, -110]);
  
  // 3D Perspective rotation changes dynamically on scroll to create structural depth
  const rotateXFg = useTransform(scrollY, [0, 800], [0, -6]);
  const rotateXVisual = useTransform(scrollY, [0, 800], [0, 12]);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex flex-col justify-center items-stretch overflow-hidden bg-charcoal-950 text-white pt-28 md:pt-32 pb-16 px-6 md:px-12"
      style={{ perspective: 1200 }}
    >
      {/* Background Graphic Content using layered gradients for supreme premium fidelity */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.05)_0%,rgba(11,11,11,0.99)_85%)]" />
        
        {/* Cinematic drone-shot loop representational of Yamuna Expressway & surrounding development */}
        <motion.div 
          style={{ y: yBg, scale: scaleBg, rotate: rotateBg }}
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        >
          {/* Lazy-loaded hardware-accelerated background video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-35 lg:opacity-50 transition-opacity duration-1000 select-none will-change-transform"
            poster="https://images.unsplash.com/photo-1620332372374-ee110c558479?auto=format&fit=crop&q=80&w=1600"
          >
            <source 
              src="https://assets.mixkit.co/videos/preview/mixkit-highway-junction-with-high-traffic-at-sunset-aerial-shot-34193-large.mp4" 
              type="video/mp4" 
            />
            <source 
              src="https://assets.mixkit.co/videos/preview/mixkit-top-view-of-cars-driving-on-a-highway-at-sunset-34195-large.mp4" 
              type="video/mp4" 
            />
            Your browser does not support the video tag.
          </video>

          {/* Custom hardware-accelerated dark charcoal overlay with multiply blend mode for outstanding typography contrast and high depth scale */}
          <div className="absolute inset-0 bg-charcoal-900/90 mix-blend-multiply pointer-events-none" />
        </motion.div>

        {/* Master Linear/Radial Gradients - The "Nano-Banana" Multi-Layer Blend Mask */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/85 to-transparent z-1 hidden lg:block pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-charcoal-950/20 to-charcoal-950 z-1 lg:hidden pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/60 z-1 pointer-events-none" />

        {/* Subtle grid accent for high-end investor-tech aura */}
        <div 
          className="absolute inset-0 opacity-6 bg-[linear-gradient(to_right,#C5A059_1px,transparent_1px),linear-gradient(to_bottom,#C5A059_1px,transparent_1px)] bg-[size:5rem_5rem] z-2" 
          id="hero-grid-pattern"
        />

        {/* Cinematic falling kinetic particle systems */}
        <FloatingParticles />
        <FramerMotionParticles />
        
        {/* Warm Golden Glow to simulate Sunset illumination on the curved towers */}
        <div className="absolute top-[20%] right-[15%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-gold-600/10 blur-[150px] rounded-full pointer-events-none z-1" />
      </div>

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto w-full z-10 flex-grow mt-6 lg:mt-10 flex flex-col justify-between"
      >
        
        {/* Immersive Cinematic Hero layout with right section open to present the background skyscraper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full my-auto">
          
          {/* Left Column: Premium Real Estate Presentation Block with 3D Parallax */}
          <motion.div 
            className="lg:col-span-8 flex flex-col justify-center text-left origin-left" 
            id="hero-copy-column"
            style={{ y: yFgLeft, rotateX: rotateXFg, transformStyle: 'preserve-3d' }}
          >
            
            {/* Exclusive High-Rise Launch Pill Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-950/70 to-charcoal-900/90 border border-gold-500/25 px-4 py-1.5 rounded-full mb-6 max-w-fit shadow-lg shadow-charcoal-950/50 backdrop-blur-md"
              id="hero-launch-badge"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
              <span className="text-[10px] font-mono tracking-[0.25em] text-gold-300 font-semibold uppercase leading-none block pt-[1.5px]">
                Exclusive New High-Rise
              </span>
            </motion.div>

            {/* Main Title text overlay - matching premium luxury display typography */}
            <h1
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[70px] leading-[1.09] tracking-tight text-white mb-6 font-normal"
              id="hero-title"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span 
                  variants={titleLineVariants}
                  className="block font-medium"
                >
                  The Tallest Luxury
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span 
                  variants={titleLineVariants}
                  className="block font-medium"
                >
                  Landmark on
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span 
                  variants={titleLineVariants}
                  className="block text-gold-500 font-serif font-semibold"
                >
                  Yamuna Expressway
                </motion.span>
              </span>
            </h1>

            {/* Solid Horizontal Gold separating line */}
            <motion.div 
              variants={itemVariants}
              className="w-24 h-[1.5px] bg-gold-500 mb-8 origin-left"
            />

            {/* Main pricing subtitle with high contrast */}
            <motion.p
              variants={itemVariants}
              className="max-w-2xl text-charcoal-200 text-sm sm:text-base md:text-[17px] font-normal leading-relaxed tracking-wide mb-8"
              id="hero-description"
            >
              Fully-furnished investor-grade luxury suites starting at <span className="text-white font-semibold underline decoration-gold-500/50 underline-offset-4">₹77L*</span>. <br />
              <span className="text-gold-400 font-semibold text-base sm:text-lg">15 mins from Noida Intl. Airport.</span>
            </motion.p>

            {/* Exclusive Project Highlights list for upscale validation */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col space-y-3.5 mb-10 text-left"
              id="hero-features-checklist"
            >
              <div className="flex items-center space-x-3">
                <div className="p-1 rounded-full bg-gold-950/80 border border-gold-500/30">
                  <Check className="w-3.5 h-3.5 text-gold-400" />
                </div>
                <span className="text-charcoal-200 text-xs sm:text-sm font-sans tracking-wide">
                  <strong className="text-white font-medium">Bento Wave Facade</strong> with elegant curved balconies
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-1 rounded-full bg-gold-950/80 border border-gold-500/30">
                  <Check className="w-3.5 h-3.5 text-gold-400" />
                </div>
                <span className="text-charcoal-200 text-xs sm:text-sm font-sans tracking-wide">
                  <strong className="text-white font-medium">Fully-Furnished Suites</strong> with 12% Assured Returns*
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-1 rounded-full bg-gold-950/80 border border-gold-500/30">
                  <Check className="w-3.5 h-3.5 text-gold-400" />
                </div>
                <span className="text-charcoal-200 text-xs sm:text-sm font-sans tracking-wide">
                  <strong className="text-white font-medium">Strategic Hub Position</strong> directly facing the F1 Motorsports Track
                </span>
              </div>
            </motion.div>

            {/* Big premium action buttons with luxury magnetic physics */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              id="hero-cta-group"
            >
              <Magnetic range={100} strength={0.25} className="w-full sm:w-auto">
                <button
                  onClick={onOpenInquiryModal}
                  className="w-full px-8 sm:px-10 py-4.5 sm:py-5 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 hover:from-gold-500 hover:via-gold-400 hover:to-gold-300 text-charcoal-950 font-sans text-xs tracking-[0.2em] font-extrabold uppercase transition-all duration-300 shadow-[0_10px_35px_rgba(197,160,89,0.3)] hover:shadow-[0_12px_45px_rgba(197,160,89,0.5)] flex items-center justify-center space-x-3 cursor-pointer rounded-sm"
                >
                  <Download className="w-4 h-4 text-charcoal-950 stroke-[3]" />
                  <span>DOWNLOAD INVESTOR DECK</span>
                </button>
              </Magnetic>
              
              <Magnetic range={100} strength={0.25} className="w-full sm:w-auto">
                <button
                  onClick={() => {
                    const element = document.getElementById('calculator');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full px-8 sm:px-10 py-4.5 sm:py-5 bg-transparent hover:bg-white/5 text-gold-500 border border-gold-500/25 hover:border-gold-500 font-sans text-xs tracking-[0.2em] font-extrabold uppercase transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer rounded-sm"
                >
                  <span>MODEL INVESTMENT ROI</span>
                </button>
              </Magnetic>
            </motion.div>

          </motion.div>

          {/* Right Column: High-fidelity interactive architectural showcase model with distinct Parallax plane */}
          <motion.div 
            variants={itemVariants}
            style={{ y: yFgRight, rotateX: rotateXVisual, transformStyle: 'preserve-3d' }}
            className="flex lg:col-span-4 w-full h-full items-center justify-center mt-12 lg:mt-0" 
            id="hero-visual-showcase-container"
          >
            <GaurBentoVisualShowcase />
          </motion.div>

        </div>

        {/* Bottom Block Area - aligning trust credentials */}
        <motion.div 
          variants={itemVariants}
          className="border-t border-gold-900/10 pt-8 mt-12 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-6" 
          id="hero-footer-bar"
        >
          
          {/* Trust credentials capsule in elegant dark card format */}
          <div className="flex flex-col md:flex-row md:items-center bg-charcoal-900/60 backdrop-blur-md border border-gold-900/20 p-5 md:py-4 md:px-6 space-y-4 md:space-y-0 text-left rounded-sm" id="hero-trust-capsule">
            
            {/* Section A: Gaur Group */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full border border-gold-500/25 bg-charcoal-950 flex items-center justify-center flex-shrink-0 text-gold-500 font-bold font-serif text-xs">
                G
              </div>
              <div>
                <span className="block text-[8px] font-mono tracking-widest text-charcoal-450 uppercase leading-none">A PROJECT BY</span>
                <span className="text-sm font-bold text-white tracking-widest uppercase font-serif mt-0.5 block">{PROJECT_DETAILS.developerTitle}</span>
              </div>
            </div>

            {/* Divider Line */}
            <div className="hidden md:block w-[1px] h-10 bg-gold-900/30 mx-6" />

            {/* Section B: RERA Verification */}
            <div className="flex items-center space-x-3">
              <div className="p-1.5 bg-gold-900/20 border border-gold-500/20 text-gold-500 rounded-full flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-gold-500" />
              </div>
              <div className="text-left">
                <span className="block text-[8px] font-mono tracking-widest text-charcoal-450 uppercase leading-none">RERA REGISTERED</span>
                <span className="text-sm font-mono font-bold text-gold-500 tracking-wider mt-0.5 block">{PROJECT_DETAILS.reraNumber}</span>
                <span className="text-[9px] text-charcoal-400 font-mono tracking-widest leading-none mt-0.5 block">www.up-rera.in</span>
              </div>
            </div>

          </div>

          {/* Quick context cards matching modern real-estate developer indices */}
          <div className="grid grid-cols-2 lg:flex items-center gap-6 text-left" id="hero-quick-index-panel">
            <div className="flex items-center space-x-2.5">
              <Plane className="w-4 h-4 text-gold-500 flex-shrink-0" />
              <div>
                <span className="text-[10px] text-charcoal-450 font-mono block leading-none uppercase">AIRPORT</span>
                <span className="text-[11px] font-semibold text-charcoal-100 font-mono">15-Min Drive</span>
              </div>
            </div>
            <div className="flex items-center space-x-2.5">
              <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0" />
              <div>
                <span className="text-[10px] text-charcoal-450 font-mono block leading-none uppercase">LOCATION</span>
                <span className="text-[11px] font-semibold text-charcoal-100 font-mono">Opp. F1 Track</span>
              </div>
            </div>
          </div>

        </motion.div>

      </motion.div>
    </section>
  );
}
