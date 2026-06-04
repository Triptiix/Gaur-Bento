/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ZoomIn, ZoomOut, Check, FileText, Sparkles, RefreshCw, 
  MapPin, Building, ShieldCheck, Bell, Sofa, Home, ArrowUpRight, Maximize2 
} from 'lucide-react';
import { FLOOR_PLANS } from '../data';
import ProgressiveImage from './ProgressiveImage';

interface FloorPlanProps {
  onOpenInquiryModal: () => void;
}

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    }
  }
};

export default function FloorPlanGallery({ onOpenInquiryModal }: FloorPlanProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(FLOOR_PLANS[0].id);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [rotationDegrees, setRotationDegrees] = useState<number>(0);

  const activePlan = FLOOR_PLANS.find(p => p.id === selectedPlanId) || FLOOR_PLANS[0];

  const handleZoomIn = () => {
    if (zoomScale < 2) setZoomScale(prev => prev + 0.2);
  };

  const handleZoomOut = () => {
    if (zoomScale > 0.8) setZoomScale(prev => prev - 0.2);
  };

  const rotatePlan = () => {
    setRotationDegrees(prev => (prev + 90) % 360);
  };

  const handleResetZoom = () => {
    setZoomScale(1);
    setRotationDegrees(0);
  };

  return (
    <motion.section 
      id="floor-plans" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="py-24 px-6 md:px-12 bg-white text-charcoal-900 relative"
    >
      {/* Abstract structural draft lines in the background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#121212_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="max-w-7xl mx-auto">
        
        {/* Luxury Section Header with Diamonds */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col items-center mb-16 text-center select-none" 
          id="floorplans-main-header"
        >
          <div className="flex items-center space-x-4 mb-2">
            <div className="w-8 h-[1px] bg-gold-600" />
            <div className="w-2 h-2 bg-gold-500 rotate-45" />
            <span className="text-xs font-mono tracking-[0.3em] text-gold-650 uppercase font-bold">
              PLANNING PRECISION
            </span>
            <div className="w-2 h-2 bg-gold-500 rotate-45" />
            <div className="w-8 h-[1px] bg-gold-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-charcoal-950 font-bold">
            Luxury Floor Plan Gallery
          </h2>
          <div className="w-24 h-[1.5px] bg-gold-500/30 mt-4" />
        </motion.div>

        {/* Outer Workbench Box */}
        <motion.div 
          variants={itemVariants}
          className="bg-charcoal-50/50 border border-charcoal-200/80 p-8 md:p-12 mb-12 relative rounded-sm" 
          id="floorplans-workbench"
        >
          
          {/* Top Row: Brand layout representation and tabs */}
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-6 mb-10 border-b border-charcoal-200/80 pb-8">
            
            {/* Top Left Stack: Gaur Bento Luxury Residences */}
            <div className="flex items-center space-x-3 text-left">
              <div className="w-10 h-10 bg-charcoal-950 flex items-center justify-center text-gold-500 font-serif font-extrabold text-sm border border-gold-500/20 rounded-xs select-none">
                G
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold tracking-widest text-charcoal-950 leading-tight">GAUR BENTO</h3>
                <p className="text-[9px] font-mono tracking-[0.25em] text-gold-650 uppercase font-semibold leading-none mt-1">Luxury Residences</p>
              </div>
            </div>

            {/* Interactive Tabs exactly matching mockup 2 */}
            <div className="flex flex-wrap gap-2.5" id="floor-plans-tab-selection">
              {FLOOR_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => {
                    setSelectedPlanId(plan.id);
                    setZoomScale(1);
                    setRotationDegrees(0);
                  }}
                  className={`px-6 py-3.5 md:py-4 text-xs tracking-widest uppercase font-bold transition-all duration-300 flex items-center space-x-2.5 rounded-sm cursor-pointer select-none ${
                    selectedPlanId === plan.id
                      ? 'bg-charcoal-950 text-white shadow-lg border border-charcoal-950'
                      : 'bg-white border border-charcoal-200 text-charcoal-500 hover:text-charcoal-950 hover:bg-charcoal-50/50'
                  }`}
                >
                  <Sofa className={`w-3.5 h-3.5 ${selectedPlanId === plan.id ? 'text-gold-500' : 'text-charcoal-450'}`} />
                  <span>{plan.name.toUpperCase()}</span>
                </button>
              ))}
            </div>

          </div>

          {/* Workbench Center Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Block: Interactive Blueprint Container */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-charcoal-200/60 p-6 relative overflow-hidden h-[420px] md:h-[480px]" id="blueprint-canvas-outer">
              
              {/* Dynamic size badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-charcoal-950 text-white text-[9px] font-mono tracking-widest uppercase px-3 py-1.5 font-bold">
                  AREA: {activePlan.areaSqFt} SQ. FT
                </span>
              </div>

              {/* Float Canvas Interactive Controllers */}
              <div className="absolute top-4 right-4 z-10 flex space-x-1.5">
                <button 
                  onClick={handleZoomIn}
                  className="p-2.5 bg-white shadow-sm border border-charcoal-200 text-charcoal-700 hover:text-gold-600 hover:bg-gold-50 transition-colors cursor-pointer rounded-xs"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={handleZoomOut}
                  className="p-2.5 bg-white shadow-sm border border-charcoal-200 text-charcoal-700 hover:text-gold-600 hover:bg-gold-50 transition-colors cursor-pointer rounded-xs"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={rotatePlan}
                  className="p-2.5 bg-white shadow-sm border border-charcoal-200 text-charcoal-700 hover:text-gold-600 hover:bg-gold-50 transition-colors cursor-pointer rounded-xs"
                  title="Rotate Blueprint"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Center Canvas with Interactive scale & rotation */}
              <div className="flex-grow flex justify-center items-center overflow-hidden h-full">
                <div 
                  className="transition-all duration-300 ease-out flex justify-center items-center w-full h-full"
                  style={{ 
                    transform: `scale(${zoomScale}) rotate(${rotationDegrees}deg)`,
                  }}
                >
                  <ProgressiveImage
                    src={activePlan.blueprintUrl}
                    alt={`${activePlan.name} blueprint`}
                    className="max-h-[300px] md:max-h-[340px] w-full h-full flex items-center justify-center"
                    imgClassName="max-h-[300px] md:max-h-[340px] max-w-full object-contain pointer-events-none select-none mix-blend-darken filter drop-shadow-lg"
                  />
                </div>
              </div>

              {/* Hand/Finger Drag Rotate & Scroll Zoom instruction capsule - exactly matching mockup 2 */}
              <div className="flex justify-center mt-2 pt-3 border-t border-charcoal-100/60">
                <div className="inline-flex items-center space-x-2 text-[10px] font-mono uppercase text-charcoal-400 font-semibold tracking-wider bg-charcoal-50 py-1.5 px-4 rounded-full border border-charcoal-200/50">
                  <span>|</span>
                  <span className="flex items-center gap-1.5 text-charcoal-600">
                    <Maximize2 className="w-3 h-3 text-gold-650" />
                    DRAG TO ROTATE
                  </span>
                  <span>|</span>
                  <span className="flex items-center gap-1.5 text-charcoal-600">
                    <ZoomIn className="w-3 h-3 text-gold-650" />
                    SCROLL TO ZOOM
                  </span>
                  <span>|</span>
                </div>
              </div>

            </div>

            {/* Right Block: Dynamic Specifications Information Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between" id="blueprint-specifications-panel">
              
              <div className="text-left">
                {/* Header Section matching mockup 2 */}
                <span className="text-[10px] font-mono tracking-widest uppercase text-gold-600 font-extrabold block mb-2">
                  KEY SPECIFICATIONS
                </span>
                <div className="w-12 h-[1px] bg-gold-500/50 mb-6" />

                {/* Vertical Specific Box items matching floor plan mockup features */}
                <div className="space-y-4 mb-8">
                  
                  {/* Area Specification Item */}
                  <div className="bg-white p-5 border border-charcoal-250/50 hover:border-gold-500/25 transition-all duration-300 flex items-start space-x-4 rounded-xs shadow-sm">
                    <div className="p-2 bg-gold-50 border border-gold-200/50 text-gold-650 rounded-xs flex-shrink-0 mt-0.5">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-charcoal-400 uppercase leading-none block">AREA</span>
                      <p className="text-base font-bold text-charcoal-950 mt-1 font-sans tracking-wide">
                        {activePlan.areaSqFt} SQ. FT.
                      </p>
                    </div>
                  </div>

                  {/* Furnishing Specification Item */}
                  <div className="bg-white p-5 border border-charcoal-250/50 hover:border-gold-500/25 transition-all duration-300 flex items-start space-x-4 rounded-xs shadow-sm">
                    <div className="p-2 bg-gold-50 border border-gold-200/50 text-gold-650 rounded-xs flex-shrink-0 mt-0.5">
                      <Sofa className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-charcoal-400 uppercase leading-none block">FULLY FURNISHED</span>
                      <p className="text-xs md:text-sm text-charcoal-600 leading-relaxed mt-1 font-medium font-sans">
                        Premium luxury furniture and elegant interiors.
                      </p>
                    </div>
                  </div>

                  {/* Automation Specification Item */}
                  <div className="bg-white p-5 border border-charcoal-250/50 hover:border-gold-500/25 transition-all duration-300 flex items-start space-x-4 rounded-xs shadow-sm">
                    <div className="p-2 bg-gold-50 border border-gold-200/50 text-gold-650 rounded-xs flex-shrink-0 mt-0.5">
                      <Home className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-charcoal-450 uppercase leading-none block">SMART HOME ENABLED</span>
                      <p className="text-xs md:text-sm text-charcoal-600 leading-relaxed mt-1 font-medium font-sans">
                        Integrated automation for lighting, climate, and security.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Action Gold Button exactly matching mockup 2 */}
              <div className="pt-6 border-t border-charcoal-200 mt-auto">
                <button
                  onClick={onOpenInquiryModal}
                  className="w-full py-5 bg-gold-500 hover:bg-gold-400 text-charcoal-950 hover:shadow-md font-sans text-xs tracking-widest font-extrabold uppercase transition-all duration-300 flex items-center justify-center space-x-3 cursor-pointer rounded-xs"
                >
                  <FileText className="w-4 h-4 fill-current text-charcoal-950" />
                  <span>DOWNLOAD TECHNICAL SPECS PDF</span>
                </button>
              </div>

            </div>

          </div>

        </motion.div>

        {/* Bottom Banner Row: 4 premium value columns exactly matching mockup 2 */}
        <motion.div 
          variants={itemVariants}
          id="floor-plans-bottom-grid" 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-charcoal-200"
        >
          
          {/* Col 1 */}
          <div className="flex items-start space-x-3.5 text-left p-2">
            <div className="p-2.5 bg-gold-50 border border-gold-200/50 text-gold-600 rounded-sm flex-shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-950 font-sans">PRIME LOCATION</h4>
              <p className="text-[11px] md:text-xs text-charcoal-450 mt-1 leading-relaxed leading-normal">
                Connected to everything
              </p>
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex items-start space-x-3.5 text-left p-2">
            <div className="p-2.5 bg-gold-50 border border-gold-200/50 text-gold-600 rounded-sm flex-shrink-0 mt-0.5">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-950 font-sans">WORLD-CLASS AMENITIES</h4>
              <p className="text-[11px] md:text-xs text-charcoal-450 mt-1 leading-relaxed leading-normal">
                Elevated living experience
              </p>
            </div>
          </div>

          {/* Col 3 */}
          <div className="flex items-start space-x-3.5 text-left p-2">
            <div className="p-2.5 bg-gold-50 border border-gold-200/50 text-gold-600 rounded-sm flex-shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-950 font-sans">24/7 SECURITY</h4>
              <p className="text-[11px] md:text-xs text-charcoal-450 mt-1 leading-relaxed leading-normal">
                Your safety, our priority
              </p>
            </div>
          </div>

          {/* Col 4 */}
          <div className="flex items-start space-x-3.5 text-left p-2">
            <div className="p-2.5 bg-gold-50 border border-gold-200/50 text-gold-600 rounded-sm flex-shrink-0 mt-0.5">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-950 font-sans">CONCIERGE SERVICE</h4>
              <p className="text-[11px] md:text-xs text-charcoal-450 mt-1 leading-relaxed leading-normal">
                Tailored to your lifestyle
              </p>
            </div>
          </div>

        </motion.div>

      </div>
    </motion.section>
  );
}
