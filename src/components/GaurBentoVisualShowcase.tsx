/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Building2, Trees, ShieldCheck, Heart } from 'lucide-react';

interface ActiveSection {
  title: string;
  badge: string;
  desc: string;
  roi: string;
  color: string;
}

export default function GaurBentoVisualShowcase() {
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [activeTooltip, setActiveTooltip] = useState<ActiveSection | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const bentoViews = [
    {
      id: 'elevation',
      title: 'Iconic Twin Towers',
      subtitle: 'Main Architectural Elevation',
      url: 'https://gaursstudiobento.com/wp-content/uploads/2026/03/highlights-1.webp',
    },
    {
      id: 'curve',
      title: 'Bento Curves Close-up',
      subtitle: 'Architectural Wavy Balconies',
      url: 'https://gaursstudiobento.com/wp-content/uploads/2026/03/gal2.webp',
    },
    {
      id: 'retail',
      title: 'High-Street Galleria',
      subtitle: 'Double-Height Retail Avenue',
      url: 'https://gaursstudiobento.com/wp-content/uploads/2026/03/gal3.webp',
    },
    {
      id: 'lounge',
      title: 'Signatures & Amenities',
      subtitle: 'Executive Business Club & Lounge',
      url: 'https://gaursstudiobento.com/wp-content/uploads/2026/03/gal5.webp',
    }
  ];

  const triggerTooltip = (part: string, info: ActiveSection) => {
    setHoveredPart(part);
    setActiveTooltip(info);
  };

  const clearTooltip = () => {
    setHoveredPart(null);
    setActiveTooltip(null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate relative mouse coordinates from center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Compute premium 3D axis rotations (max 8 degrees tilt)
    const maxTilt = 8;
    const tiltX = (mouseY / (height / 2)) * -maxTilt;
    const tiltY = (mouseX / (width / 2)) * maxTilt;
    
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeaveGlobal = () => {
    setTilt({ x: 0, y: 0 });
    clearTooltip();
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeaveGlobal}
      className="relative w-full h-[480px] sm:h-[580px] lg:h-[820px] flex items-end justify-center pointer-events-auto select-none"
      id="gaur-bento-architectural-model"
      style={{ perspective: 1200 }}
    >
      {/* Immersive ambient glows mimicking sunlight reflection */}
      <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] bg-amber-400/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[250px] h-[250px] bg-cyan-400/5 blur-[80px] rounded-full pointer-events-none z-0" />

      {/* Floating Viewport Selector in Glassy Dock format (Architectural Lens) */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-36 sm:bottom-40 lg:left-0 lg:-translate-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:bottom-auto flex lg:flex-col items-center gap-2.5 bg-charcoal-900/90 backdrop-blur-md border border-gold-500/20 p-2.5 rounded-sm shadow-[0_15px_30px_rgba(0,0,0,0.5)] z-30">
        <span className="hidden lg:block text-[8px] font-mono font-bold tracking-widest text-gold-500/80 rotate-180 [writing-mode:vertical-lr] mx-auto mb-1 uppercase">
          Architectural Lens
        </span>
        <div className="flex lg:flex-col gap-2.5">
          {bentoViews.map((v, idx) => (
            <button
              key={v.id}
              onClick={() => setCurrentImageIdx(idx)}
              className={`relative w-12 h-16 rounded-xs overflow-hidden border transition-all duration-300 group/btn ${
                currentImageIdx === idx 
                  ? 'border-gold-400 ring-1 ring-gold-400/30 scale-105' 
                  : 'border-white/10 hover:border-gold-500/40 opacity-70 hover:opacity-100'
              }`}
              title={`${v.title} - ${v.subtitle}`}
            >
              <img src={v.url} alt={v.title} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 bg-gold-400/10 mix-blend-color transition-opacity ${currentImageIdx === idx ? 'opacity-100' : 'opacity-0'}`} />
              <div className="absolute bottom-0 inset-x-0 bg-charcoal-950/85 py-0.5 text-[6px] font-mono font-extrabold text-center text-white/90 truncate px-0.5 uppercase tracking-tighter">
                {v.id}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Active View Title Label Box */}
      <div className="absolute top-2 left-4 bg-charcoal-950/85 border border-gold-500/20 py-1.5 px-3 rounded-xs pointer-events-none z-20 text-left">
        <span className="block text-[7px] font-mono uppercase tracking-[0.25em] text-gold-500">Active Camera Lens</span>
        <span className="block text-xs font-serif font-bold text-white tracking-wide">{bentoViews[currentImageIdx].title}</span>
        <span className="block text-[8px] font-sans text-charcoal-450 truncate">{bentoViews[currentImageIdx].subtitle}</span>
      </div>

      {/* Interactive Tooltip Callouts for Investor Engagement */}
      <AnimatePresence>
        {activeTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-14 left-1/2 -translate-x-1/2 w-[90%] sm:w-[320px] bg-charcoal-900/95 backdrop-blur-xl border border-gold-500/35 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] rounded-sm z-40 text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-[9px] font-mono tracking-widest px-2.5 py-1 rounded-full uppercase font-bold ${activeTooltip.color}`}>
                {activeTooltip.badge}
              </span>
              <span className="text-[10px] font-mono text-gold-400 font-bold tracking-wider">
                {activeTooltip.roi}
              </span>
            </div>
            <h4 className="text-sm font-serif text-white font-bold tracking-wide mb-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-gold-400" />
              {activeTooltip.title}
            </h4>
            <p className="text-xs text-charcoal-350 leading-relaxed font-sans">
              {activeTooltip.desc}
            </p>
            <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gold-500/70">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Investor Certified
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 animate-pulse" /> 12% returns
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Model Alignment Frame with Real-Image High Contrast integration */}
      <motion.div 
        className="relative w-full max-w-[480px] h-[340px] sm:h-[440px] lg:h-[650px] flex items-center justify-center z-10 mb-2"
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 25, mass: 0.5 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Real High-Fidelity Gaur Bento Architectural Representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative w-full max-w-[380px] sm:max-w-[400px] aspect-[3/4] rounded-lg overflow-hidden border border-gold-500/15 shadow-[0_0_50px_rgba(197,160,89,0.12)] bg-charcoal-900 group"
          id="real-gaur-bento-asset-container"
        >
          {/* Animated Render Display with Cross-Fade */}
          <div className="absolute inset-0 w-full h-full bg-charcoal-900">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={currentImageIdx}
                src={bentoViews[currentImageIdx].url}
                alt={bentoViews[currentImageIdx].title}
                initial={{ opacity: 0, filter: 'blur(10px)' }}
                animate={{ opacity: 0.85, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(10px)' }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:opacity-100 transition-all duration-700 ease-in-out scale-102 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>

          {/* ========================================================
              Multi-Layer Nano-Banana Blend Mask to Match Theme
              ======================================================== */}
          {/* 1. Deep charcoal vignette shading to blend bottom into section background */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-transparent pointer-events-none z-10" />
          
          {/* 2. Side shading to naturally mask sharp edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-charcoal-950 to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-charcoal-950 to-transparent pointer-events-none z-10" />
          
          {/* 3. Top luxury dark transition */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-charcoal-950 to-transparent pointer-events-none z-10" />

          {/* 4. Warm golden sunset light overlay effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-gold-950/15 via-transparent to-amber-500/10 mix-blend-color-dodge pointer-events-none z-10" />

          {/* 5. Delicate tech lines on the image */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(197,160,89,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(197,160,89,0.03)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] pointer-events-none z-10" />

          {/* Golden Hotspot Pins - Only show on primary architectural elevation */}
          {currentImageIdx === 0 && [
            {
              id: 'sky-deck',
              title: 'Executive Sky Garden',
              badge: 'Sky Gardens',
              desc: 'Multi-tiered luxury sky decks, yoga pavilions, and private lounges offering magnificent 270° views of the Yamuna Expressway.',
              roi: 'Penthouse Club',
              color: 'bg-emerald-950 text-emerald-300 border border-emerald-500/20',
              top: '15%',
              left: '52%',
            },
            {
              id: 'bento-suites',
              title: 'Signature Bento Suites',
              badge: 'Bento Facade',
              desc: 'Fully-furnished premium residences featuring architectural curved wave glass, wrap-around high-contrast balconies, and smart automated security.',
              roi: '₹77 Lakhs Onwards',
              color: 'bg-gold-950 text-gold-400 border border-gold-500/20',
              top: '48%',
              left: '42%',
            },
            {
              id: 'retail-galleria',
              title: 'Double-Height High Street',
              badge: 'Retail Galleria',
              desc: 'Direct accessibility from the expressway with luxury retail plazas, curated cafes, lifestyle center, and the main corporate grand lobby.',
              roi: 'Premium Investment Spot',
              color: 'bg-cyan-950 text-cyan-300 border border-cyan-500/20',
              top: '82%',
              left: '60%',
            }
          ].map((hs) => {
            const isActive = hoveredPart === hs.id;
            return (
              <div
                key={hs.id}
                className="absolute z-35 cursor-pointer group/hotspot select-none"
                style={{ top: hs.top, left: hs.left }}
                onClick={() => triggerTooltip(hs.id, hs)}
                onMouseEnter={() => triggerTooltip(hs.id, hs)}
                onMouseLeave={clearTooltip}
              >
                {/* Outermost pulsing ring */}
                <div className="absolute -inset-4 rounded-full bg-gold-400/20 animate-ping group-hover/hotspot:bg-gold-400/30 [animation-duration:2.5s]" />
                
                {/* Secondary expanding radial halo */}
                <div className={`absolute -inset-2.5 rounded-full border border-gold-400/40 bg-charcoal-950/70 transition-all duration-300 ${
                  isActive ? 'scale-125 border-gold-400' : 'scale-100'
                }`} />

                {/* Core tiny solid golden node */}
                <div className={`relative w-3.5 h-3.5 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 shadow-[0_0_12px_rgba(245,158,11,0.8)] transition-all duration-300 ${
                  isActive ? 'scale-110' : 'scale-100'
                }`}>
                  <div className="absolute inset-1 rounded-full bg-white shadow-inner" />
                </div>
              </div>
            );
          })}

          {/* Dynamic LED Running billboard simulated label at the bottom retail row of the image */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] bg-charcoal-950/90 border border-gold-500/30 p-2 rounded-sm shadow-[0_4px_20px_rgba(0,0,0,0.85)] z-20 backdrop-blur-md">
            <div className="flex items-center justify-between gap-3 overflow-hidden">
              <span className="text-[7.5px] font-mono tracking-[0.2em] text-gold-400 font-bold uppercase shrink-0">BENTO GALLERIA</span>
              <div className="h-3 w-[1px] bg-gold-900/40" />
              {/* Sliding LED matrix bar */}
              <div className="relative flex-grow h-4.5 bg-gradient-to-r from-cyan-950 to-blue-950 border border-cyan-400/40 rounded-xs overflow-hidden flex items-center justify-center shadow-[0_0_8px_rgba(6,182,212,0.5)]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:2px_2px] opacity-80" />
                <span className="text-[10px] font-mono font-black text-cyan-200 tracking-[0.25em] -mt-[1px] animate-pulse">
                  RUN
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

    </div>
  );
}
