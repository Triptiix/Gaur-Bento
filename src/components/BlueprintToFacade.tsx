/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Sparkles, Hammer, Layers, Eye, Users, RefreshCw, Volume2, VolumeX } from 'lucide-react';

interface Stage {
  id: number;
  label: string;
  badge: string;
  title: string;
  description: string;
  highlight: string;
}

const STAGES: Stage[] = [
  {
    id: 0,
    label: 'Blueprint',
    badge: 'STAGE 01 — SCHEMATIC DESIGN',
    title: 'Neon Vector Blueprints',
    description: 'The mathematical coordinates of modern luxury. High-precision vector designs mapped directly to Noida International Airport coordinates.',
    highlight: '82% efficiency ratio'
  },
  {
    id: 1,
    label: 'Structure',
    badge: 'STAGE 02 — MONOLITHIC BEAMS',
    title: 'Reinforced Core Columns',
    description: 'High-grade volcanic aggregate concrete columns rising up to 40 storeys, designed with earthquakes-resistant foundation pillars.',
    highlight: 'M80 Grade Volcanic Mix'
  },
  {
    id: 2,
    label: 'Glass Facade',
    badge: 'STAGE 03 — ENVELOPE INSULATION',
    title: 'Double-Glazed Bronze Fins',
    description: 'Dynamic wavy concrete balcony slab layers fitted with premium double-glazed thermal glass fins to insulate wind sound and lock energy.',
    highlight: 'U-Value 1.1 thermal defense'
  },
  {
    id: 3,
    label: 'Premium Development',
    badge: 'STAGE 04 — INFRASTRUCTURE COMPLETION',
    title: 'Lush Sky Gardens & Galleria',
    description: 'Deployment of vertical cascading sky-gardens, double-height high-street Bento Galleria storefronts, and golden crown caps representing status.',
    highlight: '4,000 sq.ft. of green sky-decks'
  },
  {
    id: 4,
    label: 'Thriving Community',
    badge: 'STAGE 05 — THE COMPLETED INVESTMENT',
    title: 'The Connected Future City',
    description: 'Bose-equipped clubrooms, active dual-speed EV transit channels, and high-net-worth investor groups driving massive local capital appreciation.',
    highlight: '12% Assured Returns Activated'
  }
];

export default function BlueprintToFacade() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Scroll tracking to link page scrolling with the building emerge sequence
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  // Map scroll progress (0 to 1) to stage index (0 to 4)
  const scrollStage = useTransform(scrollYProgress, [0.1, 0.9], [0, 4]);

  useEffect(() => {
    const unsubscribe = scrollStage.onChange((latest) => {
      const rounded = Math.min(Math.max(Math.round(latest), 0), 4);
      if (rounded !== activeStage) {
        setActiveStage(rounded);
        playTactileTick();
      }
    });
    return () => unsubscribe();
  }, [scrollStage, activeStage]);

  // Synthetic Web Audio tick generator mimicking luxury mechanical bezels
  const playTactileTick = () => {
    if (!audioEnabled) return;
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Generate a super tight, high-frequency transient click
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1450, ctx.currentTime); // high mechanical frequency
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.015);

      gainNode.gain.setValueAtTime(0.045, ctx.currentTime); // soft, understated
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.015);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.015);
    } catch (e) {
      console.warn('Tactile audio context failed to initialize:', e);
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetVal = parseInt(e.target.value, 10);
    if (targetVal !== activeStage) {
      setActiveStage(targetVal);
      playTactileTick();
    }
  };

  return (
    <section 
      ref={containerRef}
      id="blueprint-storyteller-section" 
      className="py-24 px-6 md:px-12 bg-charcoal-900 border-t border-gold-900/15 text-left relative overflow-hidden"
    >
      {/* Background blueprint details */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.03),transparent_40%)] pointer-events-none" />
      
      {/* Technical draft grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(197,160,89,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(197,160,89,0.01)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none opacity-45" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono tracking-[0.25em] text-gold-500 font-extrabold uppercase mb-2.5 block">
              Scroll Storytelling
            </span>
            <h2 className="font-serif text-3xl sm:text-4.2xl text-white font-medium tracking-tight mb-4">
              Watch Your Investment <span className="text-gold-400 italic">Rise</span>
            </h2>
            <p className="text-sm font-sans text-charcoal-300 leading-relaxed">
              Drag the premium controller dial or simply scroll down the page to watch the blueprint evolution assemble into Delhi NCR’s defining ultra-luxury landmark.
            </p>
          </div>

          {/* Luxury Audio Toggle */}
          <button
            onClick={() => {
              setAudioEnabled(!audioEnabled);
              // Wake or resume audio context on interaction to comply with browser autoplay policies
              if (audioContextRef.current) audioContextRef.current.resume();
            }}
            className="flex items-center gap-2 px-3.5 py-2 bg-charcoal-950 border border-gold-900/30 text-[10px] font-mono text-gold-500 uppercase tracking-widest hover:border-gold-500/50 transition-all rounded-xs shadow-md select-none"
          >
            {audioEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-gold-400 animate-pulse" /> Audio Feedback: On
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-charcoal-400" /> Audio Feedback: Off
              </>
            )}
          </button>
        </div>

        {/* Master Construction Canvas Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* COLUMN LEFT: State Interactive Controls */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            
            <div className="space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="space-y-4"
                >
                  <span className="text-[9px] font-mono tracking-widest px-3 py-1.5 rounded-full bg-gold-950 border border-gold-500/20 text-gold-400 font-bold uppercase inline-block">
                    {STAGES[activeStage].badge}
                  </span>
                  <h3 className="font-serif text-2.5xl sm:text-3.5xl text-white font-medium tracking-tight">
                    {STAGES[activeStage].title}
                  </h3>
                  <p className="text-sm font-sans text-charcoal-250 leading-relaxed">
                    {STAGES[activeStage].description}
                  </p>
                  
                  {/* Phase Stats highlight */}
                  <div className="p-4 bg-charcoal-950/80 border border-white/5 rounded-xs mt-6 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-charcoal-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-gold-500" /> Key Feature Focus:
                    </span>
                    <strong className="text-xs font-mono text-gold-400 font-bold text-right">
                      {STAGES[activeStage].highlight}
                    </strong>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Apple-grade Linear Slider Dial with Web Audio feedback ticks */}
            <div className="space-y-3.5 pt-6 border-t border-white/5">
              <div className="flex items-center justify-between text-[11px] font-mono text-charcoal-400 tracking-wider">
                <span>PROJECT SCHEMATIC</span>
                <span className="text-gold-500 font-bold uppercase">{STAGES[activeStage].label}</span>
              </div>
              
              <div className="relative flex items-center">
                <input 
                  type="range"
                  min="0"
                  max="4"
                  step="1"
                  value={activeStage}
                  onChange={handleSliderChange}
                  className="w-full h-1 bg-charcoal-950 border border-gold-900/15 rounded-full appearance-none cursor-pointer accent-gold-500 outline-none focus:ring-1 focus:ring-gold-500"
                  style={{
                    background: `linear-gradient(to right, #dfa04e ${activeStage * 25}%, #111115 ${activeStage * 25}%)`
                  }}
                />
              </div>

              {/* Incremental stage labels */}
              <div className="grid grid-cols-5 text-center mt-2">
                {STAGES.map((s, index) => (
                  <button 
                    key={s.id}
                    onClick={() => {
                      setActiveStage(index);
                      playTactileTick();
                    }}
                    className={`text-[8.5px] font-mono tracking-tight uppercase leading-none transition-colors ${
                      index === activeStage 
                        ? 'text-gold-400 font-black scale-105' 
                        : 'text-charcoal-450 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* COLUMN RIGHT: Vector Architecture Rendering Canvas */}
          <div className="lg:col-span-7 bg-charcoal-950/70 border border-gold-900/15 p-8 sm:p-12 min-h-[460px] flex items-center justify-center rounded-sm relative shadow-inner">
            
            {/* Background design coordinates readout */}
            <div className="absolute top-4 left-4 font-mono text-[7.5px] text-charcoal-550 space-y-0.5 pointer-events-none">
              <div>PROJECT CORE: SECTOR 19</div>
              <div>COORD LAT: 28.3752 / LNG: 77.5358</div>
            </div>

            <div className="absolute top-4 right-4 font-mono text-[7.5px] text-gold-500/50 pointer-events-none border border-gold-500/20 px-2 py-0.5 rounded-xs animate-pulse">
              AUTOPLAY SYNC: READY
            </div>

            {/* Vector wireframe tower representation expanding based on active stage */}
            <div className="relative w-full max-w-[320px] h-[340px] flex items-end justify-center">

              {/* Ambient backdrop grid coordinates circle */}
              <div className="absolute inset-x-0 bottom-4 top-12 border border-dashed border-charcoal-800/40 rounded-full scale-[0.8] aspect-square flex items-center justify-center opacity-60">
                <div className="w-[80%] h-[80%] border border-dashed border-charcoal-900 rounded-full" />
              </div>

              {/* Drawing layers based on activeStages */}
              
              {/* STAGE 1: CYAN Blueprint Wireframe (Drawn initially, fades/dims out in later stages) */}
              <svg 
                className={`absolute inset-0 w-full h-full text-cyan-400 select-none transition-all duration-700 ${
                  activeStage === 0 ? 'opacity-100 scale-100' : 'opacity-25 scale-[0.98]'
                }`} 
                viewBox="0 0 100 100" 
                fill="none" 
                stroke="currentColor"
              >
                {/* Structural foundation slabs */}
                <path d="M 15 90 L 85 90 L 78 94 L 22 94 Z" strokeWidth="0.5" strokeDasharray="2 3" />
                <path d="M 18 86 L 82 86 L 75 90 L 25 90 Z" strokeWidth="0.5" className="animate-pulse" />
                
                {/* Main tower skeletons */}
                <path d="M 32 86 L 32 20 M 46 86 L 46 20 M 68 86 L 68 12 M 52 86 L 52 12" strokeWidth="0.35" strokeDasharray="3 3" />
                
                {/* Cross diagonal crane support vectors */}
                <path d="M 32 28 L 46 38 M 32 48 L 46 58 M 32 68 L 46 78" strokeWidth="0.2" strokeOpacity="0.5" />
                <path d="M 52 22 L 68 32 M 52 42 L 68 52 M 52 62 L 68 72" strokeWidth="0.2" strokeOpacity="0.5" />

                {/* Left curve blueprint sweep */}
                <path d="M 32 86 L 32 30 C 32 21, 38 18, 50 18 L 52 86" strokeWidth="0.4" strokeDasharray="1 2" />
              </svg>

              {/* STAGE 2: Monolithic concrete column structure elements */}
              {activeStage >= 1 && (
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 w-full h-full flex items-end justify-center pointer-events-none"
                >
                  <svg className="w-full h-full text-charcoal-400/90" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                    {/* Rising concrete pillar structures */}
                    <rect x="28" y="45" width="4" height="41" fill="currentColor" opacity="0.35" strokeWidth="0.5" />
                    <rect x="44" y="45" width="4" height="41" fill="currentColor" opacity="0.35" strokeWidth="0.5" />
                    <rect x="52" y="32" width="3.5" height="54" fill="currentColor" opacity="0.25" strokeWidth="0.5" />
                    <rect x="64" y="32" width="3.5" height="54" fill="currentColor" opacity="0.25" strokeWidth="0.5" />
                    
                    {/* Primary structural joints */}
                    <line x1="28" y1="58" x2="48" y2="58" strokeWidth="1" strokeOpacity="0.8" />
                    <line x1="28" y1="72" x2="48" y2="72" strokeWidth="1" strokeOpacity="0.8" />
                    <line x1="52" y1="46" x2="67.5" y2="46" strokeWidth="1" strokeOpacity="0.6" />
                    <line x1="52" y1="64" x2="67.5" y2="64" strokeWidth="1" strokeOpacity="0.6" />
                    
                    {/* Foundational basement block */}
                    <path d="M 12 86 L 88 86 L 86 89 L 14 89 Z" fill="currentColor" opacity="0.4" />
                  </svg>
                </motion.div>
              )}

              {/* STAGE 3: Glass Panel Facade and curve elements */}
              {activeStage >= 2 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 w-full h-full flex items-end justify-center pointer-events-none"
                >
                  <svg className="w-full h-full text-gold-500/60" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                    {/* Wavy Horizontal balcony slabs representing iconic Bento curves */}
                    {Array.from({ length: 8 }).map((_, i) => (
                      <path 
                        key={i}
                        d={`M 26 ${48 + i * 5} C 32 ${46 + i * 5}, 40 ${46 + i * 5}, 48 ${48 + i * 5}`} 
                        strokeWidth="1.2" 
                        stroke="rgba(197, 160, 89, 0.75)" 
                      />
                    ))}

                    {/* Vertical Bronze Fin grid lines matching real showcase */}
                    {Array.from({ length: 4 }).map((_, i) => (
                      <line 
                        key={i}
                        x1={54 + i * 4} 
                        y1="32" 
                        x2={54 + i * 4} 
                        y2="86" 
                        strokeWidth="0.65" 
                        stroke="rgba(197, 160, 89, 0.85)" 
                        strokeDasharray={i % 2 === 0 ? 'none' : '3 1'}
                      />
                    ))}

                    {/* Glass curtain wall reflection shimmer */}
                    <polygon points="56,36 62,32 62,86 56,86" fill="rgba(255,255,255,0.06)" />
                  </svg>
                </motion.div>
              )}

              {/* STAGE 4: Premium detail highlights (Sky Gardens, LED screen Galleria) */}
              {activeStage >= 3 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 w-full h-full flex items-end justify-center pointer-events-none"
                >
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                    {/* Sky Garden Penthouse Green Bush vectors */}
                    <circle cx="28" cy="44" r="2" fill="#10b981" fillOpacity="0.8" stroke="none" />
                    <circle cx="30" cy="44" r="1.5" fill="#059669" fillOpacity="0.8" stroke="none" />
                    <circle cx="48" cy="44" r="1.8" fill="#10b981" fillOpacity="0.7" stroke="none" />
                    
                    {/* LED Galleria Spotlight Glows projection lines */}
                    <polygon points="18,86 10,75 22,75" fill="rgba(197,160,89,0.12)" stroke="none" />
                    <polygon points="82,86 74,75 86,75" fill="rgba(197,160,89,0.12)" stroke="none" />

                    {/* Highly glowing crown capping caps */}
                    <line x1="52" y1="32" x2="68" y2="32" stroke="#dfa04e" strokeWidth="2.2" />
                  </svg>
                </motion.div>
              )}

              {/* STAGE 5: Complete Connected Ecosystem Nodes (Faint connectivity lines) */}
              {activeStage >= 4 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 w-full h-full flex items-end justify-center pointer-events-none"
                >
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                    {/* Outer connectivity arcs representing investor nexus channels */}
                    <path d="M 48 44 C 48 30, 70 30, 64 32" stroke="#10b981" strokeWidth="0.8" strokeDasharray="3 3" className="animate-pulse" />
                    <path d="M 30 44 C 10 40, 10 90, 18 86" stroke="#22d3ee" strokeWidth="0.7" strokeDasharray="2 2" />

                    {/* Ring spotlights flashing around the podium base */}
                    <circle cx="48" cy="44" r="3.5" stroke="#10b981" strokeWidth="0.5" className="animate-ping" style={{ transformOrigin: '48px 44px' }} />
                    <circle cx="60" cy="32" r="4.5" stroke="#dfa04e" strokeWidth="0.5" className="animate-ping" style={{ transformOrigin: '60px 32px' }} />

                    {/* Vector floating stars confirming ROI success */}
                    <path d="M 22 28 L 23 30 L 25 30 L 23 31 L 24 33 L 22 32 L 20 33 L 21 31 L 19 30 L 21 30 Z" fill="#dfa04e" className="animate-bounce" />
                    <path d="M 78 22 L 79 24 L 81 24 L 79 25 L 80 27 L 78 26 L 76 27 L 77 25 L 75 24 L 77 24 Z" fill="#dfa04e" className="animate-pulse" />
                  </svg>
                </motion.div>
              )}

              {/* Standard Base Slab & Stage Title Indicator Tag */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-charcoal-900 border border-gold-900/35 rounded-xs text-[10px] font-mono text-gold-400 font-bold tracking-widest uppercase flex items-center gap-1.5 whitespace-nowrap">
                <Layers className="w-3.5 h-3.5" /> {STAGES[activeStage].label} ACTIVE
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
