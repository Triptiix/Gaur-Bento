/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Plane, Trophy, Crown, Clapperboard, Sparkles, ArrowUpRight } from 'lucide-react';
import { BENTO_GRID_ITEMS } from '../data';

interface BentoGridProps {
  onOpenInquiryModal: () => void;
}

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "Plane": 
      return <Plane className="w-5 h-5 text-gold-400 fill-current" />;
    case "Trophy": 
      return <Trophy className="w-5 h-5 text-gold-400" />;
    case "Crown": 
      return <Crown className="w-5 h-5 text-gold-400 fill-current" />;
    case "Clapperboard": 
      return <Clapperboard className="w-5 h-5 text-gold-400" />;
    default: 
      return <Sparkles className="w-5 h-5 text-gold-400" />;
  }
};

interface ParallaxBentoCardProps {
  key?: string | number;
  item: typeof BENTO_GRID_ITEMS[0];
  index: number;
  onOpenInquiryModal: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    }
  }
};

const cardVariants: any = {
  hidden: { 
    opacity: 0, 
    y: 35,
    backgroundColor: 'rgba(15, 17, 23, 0.45)',
    borderColor: 'rgba(197, 160, 89, 0.12)',
  },
  visible: {
    opacity: 1,
    y: 0,
    backgroundColor: 'rgba(15, 17, 23, 0.45)',
    borderColor: 'rgba(197, 160, 89, 0.12)',
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    }
  },
  hover: {
    scale: 1.015,
    backgroundColor: 'rgba(23, 20, 16, 0.65)',
    borderColor: 'rgba(197, 160, 89, 0.42)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75), inset 0 0 20px rgba(197, 160, 89, 0.15)',
    transition: {
      type: "spring",
      stiffness: 180,
      damping: 20
    }
  }
};

const glowVariants: any = {
  initial: { 
    opacity: 0,
    borderColor: 'rgba(197, 160, 89, 0)',
    boxShadow: 'inset 0 0 0px rgba(197, 160, 89, 0)'
  },
  hover: { 
    opacity: 1,
    borderColor: 'rgba(197, 160, 89, 0.45)',
    boxShadow: 'inset 0 0 22px rgba(197, 160, 89, 0.2)',
    transition: { duration: 0.4, ease: 'easeOut' }
  }
};

function ParallaxBentoCard({ item, index, onOpenInquiryModal }: ParallaxBentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  
  // Track scroll position targeting this card relative to the viewport
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Staggered parallax ranges: alternate cards move at different speeds for layers of depth
  const yOffset = index % 2 === 0 ? [-12, 12] : [-25, 25];
  const cardY = useTransform(scrollYProgress, [0, 1], yOffset);

  // Smooth background position translation for a premium layered luxury feeling
  const imgYOffset = index % 2 === 0 ? ["-4%", "4%"] : ["-8%", "8%"];
  const imageY = useTransform(scrollYProgress, [0, 1], imgYOffset);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Smooth custom rotation coefficients (max 3 degrees)
    const tiltX = (mouseY / (height / 2)) * -3;
    const tiltY = (mouseX / (width / 2)) * 3;
    
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div style={{ perspective: 1000 }} className="w-full relative">
      <motion.div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ 
          y: cardY,
          rotateX: tilt.x,
          rotateY: tilt.y,
          transformStyle: 'preserve-3d'
        }}
        variants={cardVariants}
        whileHover="hover"
        className="bg-charcoal-950/45 border border-white/10 backdrop-blur-xl rounded-md overflow-hidden flex flex-col md:flex-row items-stretch min-h-[220px] group cursor-pointer shadow-lg relative"
        id={`bento-card-${item.id}`}
        onClick={onOpenInquiryModal}
      >
        {/* Subtle internal gold glow border and inset shadows upon hover via variants */}
        <motion.div 
          className="absolute inset-0 border rounded-md pointer-events-none z-30"
          variants={glowVariants}
        />

        {/* Ambient background card highlight hover flare */}
        <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        {/* Left Column: Glassmorphic text block (42% width on desktop) */}
        <div 
          className="p-8 md:w-[42%] flex flex-col justify-between text-left relative z-10 md:border-r border-gold-900/15 bg-charcoal-950/25 backdrop-blur-md"
          style={{ transform: "translateZ(30px)" }}
        >
          {/* Icon Circle block */}
          <div className="w-10 h-10 rounded-full border border-gold-500/15 bg-charcoal-950/60 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:border-gold-500/35 transition-all duration-300">
            {getIconComponent(item.icon)}
          </div>

          <div className="mt-8">
            {/* Title Header split matching mockup 3 */}
            <h3 className="text-lg md:text-xl font-serif text-white tracking-tight leading-snug">
              <span className="text-gold-500 font-bold block">{item.title}</span>
              <span className="text-[11px] font-mono tracking-wider text-charcoal-350 block mt-1 uppercase font-semibold">
                {item.highlightText}
              </span>
            </h3>
            {/* Paragraph statement below title */}
            <p className="text-xs text-charcoal-350 mt-3 leading-relaxed font-sans">
              {item.description}
            </p>
          </div>
        </div>

        {/* Right Column: High-Res Cinematic Image with luxury zoom and parallax sliding */}
        <div 
          className="md:w-[58%] h-[200px] md:h-auto relative overflow-hidden flex-grow select-none"
          style={{ transform: "translateZ(10px)" }}
        >
          <motion.div 
            style={{ 
              backgroundImage: `url('${item.image}')`,
              y: imageY,
              scale: 1.12 // Scaled to prevent showing raw empty margins during panned rendering
            }}
            className="absolute -inset-y-12 inset-x-0 bg-cover bg-center transition-transform duration-[1.2s] ease-out group-hover:scale-118"
          />
          {/* Sleek luxury gradient overlays for dark fusion */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-transparent to-transparent hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent md:hidden" />
          
          {/* Floating mini trigger button overlay */}
          <div className="absolute bottom-4 right-4 z-20 p-2.5 bg-charcoal-950/90 border border-gold-900/25 text-gold-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

      </motion.div>
    </div>
  );
}

export default function InvestmentBentoGrid({ onOpenInquiryModal }: BentoGridProps) {

  return (
    <motion.section 
      id="amenities" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="py-24 px-6 md:px-12 bg-charcoal-950 text-white relative"
    >
      {/* Background visual detail */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gold-650/5 blur-[125px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Luxury Bento Section Header */}
        <motion.div 
          variants={cardVariants}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 pb-8 border-b border-gold-900/10" 
          id="bento-header"
        >
          {/* Top Left Stack: Brand Icon & sub */}
          <div className="text-left select-none">
            <div className="flex items-center space-x-2.5 mb-2">
              <div className="w-6 h-6 bg-gold-500 hover:scale-105 transition-transform duration-300 flex items-center justify-center text-charcoal-950 font-serif font-black text-xs rounded-xs">
                G
              </div>
              <span className="font-serif text-sm tracking-widest text-white font-bold">
                GAUR BENTO
              </span>
            </div>
            <span className="text-[10px] font-mono tracking-[0.25em] text-gold-500 uppercase font-bold leading-none block">
              CRAFTED FOR THE FEW
            </span>
          </div>

          {/* Top Right Header details matching mockup 3 */}
          <div className="text-left md:text-right">
            <h2 className="text-sm font-mono tracking-[0.2em] text-gold-500 uppercase font-extrabold mb-1">
              INVESTMENT BENTO GRID
            </h2>
            <p className="font-serif text-2xl md:text-3.5xl text-charcoal-100 tracking-tight leading-none mt-1">
              Prime locations. Iconic advantages. Exceptional returns.
            </p>
          </div>
        </motion.div>

        {/* Bento Grid layout exactly matching mockup 3 (2x2 grid of horizontal split cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16" id="bento-grid-container">
          
          {BENTO_GRID_ITEMS.map((item, index) => (
            <ParallaxBentoCard
              key={item.id}
              item={item}
              index={index}
              onOpenInquiryModal={onOpenInquiryModal}
            />
          ))}

        </div>

        {/* Bottom Tagline matching mockup 3 exactly */}
        <div className="flex justify-center border-t border-gold-900/10 pt-10 select-none" id="bento-location-tagline">
          <div className="inline-flex flex-wrap justify-center items-center gap-2.5 text-xs font-mono tracking-[0.25em] text-gold-500 font-extrabold uppercase">
            <span>ICONIC LOCATION.</span>
            <span className="text-gold-900/50 hidden md:inline">|</span>
            <span>ENDURING VALUE.</span>
            <span className="text-gold-900/50 hidden md:inline">|</span>
            <span>SMART INVESTMENT.</span>
          </div>
        </div>

      </div>
    </motion.section>
  );
}
