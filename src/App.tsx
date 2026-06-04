/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import Lenis from 'lenis';
import { 
  Building, Plane, Coins, Award, Lock, ShieldCheck, Mail, Phone, 
  ChevronDown, ChevronUp, FileText, ArrowUpRight, MessageSquare, HelpCircle, AlertTriangle,
  X, CheckCircle, Download
} from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import InvestmentBentoGrid from './components/InvestmentBentoGrid';
import InvestmentRoiCalc from './components/InvestmentRoiCalc';
import FloorPlanGallery from './components/FloorPlanGallery';
import LeadModal from './components/LeadModal';
import StickyConversionBar from './components/StickyConversionBar';
import BrokerPortal from './components/BrokerPortal';
import QuickViewIndicator from './components/QuickViewIndicator';
import CurtainReveal from './components/CurtainReveal';
import LocationInsights from './components/LocationInsights';
import Magnetic from './components/Magnetic';
import BlueprintToFacade from './components/BlueprintToFacade';

import { PROJECT_DETAILS, FAQ_ITEMS } from './data';
import { saveLeadLocal } from './firebase';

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

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState<boolean>(false);
  const [isBrokerPortalOpen, setIsBrokerPortalOpen] = useState<boolean>(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [showExitIntent, setShowExitIntent] = useState<boolean>(false);
  const [exitFormSuccess, setExitFormSuccess] = useState<boolean>(false);
  
  // States for exit-intent microform
  const [exitName, setExitName] = useState<string>('');
  const [exitPhone, setExitPhone] = useState<string>('');
  const [exitEmail, setExitEmail] = useState<string>('');
  const [exitError, setExitError] = useState<string>('');

  // Count trigger to sync leads table if submitted inside modal
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);
  const [prospectusParams, setProspectusParams] = useState<{ investmentAmt: number; yieldRate: number } | null>(null);

  const handleOpenInquiryWithParams = (params?: { investmentAmt: number; yieldRate: number }) => {
    if (params) {
      setProspectusParams(params);
    } else {
      setProspectusParams(null);
    }
    setIsInquiryModalOpen(true);
  };

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis premium smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // premium fast out, smooth ease-in-out curve
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    let rAFId: number;
    function raf(time: number) {
      lenis.raf(time);
      rAFId = requestAnimationFrame(raf);
    }
    
    rAFId = requestAnimationFrame(raf);

    // Sync Lenis with Framer Motion scroll scrollYProgress if needed (standard lenis takes care or provides updates)
    lenis.on('scroll', () => {
      // Trigger scroll event natively to let elements relying on window scroll (like layout animation controllers/Framer motion) sync correctly
      window.dispatchEvent(new Event('scroll'));
    });

    return () => {
      cancelAnimationFrame(rAFId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Exit intent tracker
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // clientY < 20 indicates cursor exiting top part of viewport toward browser controls
      const hasSeenExitIntent = sessionStorage.getItem('gaur_bento_exit_intent_displayed');
      if (e.clientY < 20 && !hasSeenExitIntent && !isInquiryModalOpen && !isBrokerPortalOpen) {
        setShowExitIntent(true);
        sessionStorage.setItem('gaur_bento_exit_intent_displayed', 'true');
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [isInquiryModalOpen, isBrokerPortalOpen]);

  const handleNavigateToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      if (lenisRef.current) {
        // Offset by 80px to account for the premium glass header height
        lenisRef.current.scrollTo(section, { offset: -80, duration: 1.3 });
      } else {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleFaqToggle = (index: number) => {
    setActiveFaqIndex(prev => prev === index ? null : index);
  };

  const handleExitFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!exitName.trim() || !exitEmail.trim() || !exitPhone.trim()) {
      setExitError('Please fill out all credentials.');
      return;
    }
    
    // Save exit intent lead package
    await saveLeadLocal({
      name: exitName,
      email: exitEmail,
      phone: exitPhone,
      budget: "₹75L - ₹90L", // default
      timeline: "Immediate (0-3 Months)",
      purpose: "investment",
      nriStatus: false
    });

    setRefreshTrigger(prev => prev + 1);
    setExitFormSuccess(true);
    setExitError('');
  };

  return (
    <div className="min-h-screen bg-charcoal-950 font-sans text-charcoal-100 antialiased selection:bg-gold-500 selection:text-charcoal-900 pb-16 md:pb-0" id="main-application-frame">
      
      {/* THEATRICAL CURTAIN WORK REVEAL */}
      <CurtainReveal />
      
      {/* GOLD SCROLL PROGRESS BAR */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gold-500 origin-left z-[100]"
        style={{ scaleX }}
        id="scroll-progress-indicator"
      />
      
      {/* FLOATING QUICK VIEW SCROLL INDICATOR */}
      <QuickViewIndicator />
      
      {/* GLOBAL LUXURY COMMUNICATOR HEADER */}
      <Header 
        onOpenInquiryModal={() => setIsInquiryModalOpen(true)}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* CORE CINEMATIC VISUAL COVERBOARD */}
      <Hero 
        onOpenInquiryModal={() => setIsInquiryModalOpen(true)}
        onNavigateToSection={handleNavigateToSection}
      />

      <div className="w-full h-[1px] bg-gold-500/10" id="divider-hero-trust" />

      {/* COMPACT TRUST BANNER */}
      <TrustBar />

      <div className="w-full h-[1px] bg-gold-500/10" id="divider-trust-blueprint" />

      {/* THEATRICAL BLUEPRINT TO FACADE TIMELINE BUILDER */}
      <BlueprintToFacade />

      <div className="w-full h-[1px] bg-gold-500/10" id="divider-blueprint-bento" />

      {/* AMENITIES BENTO DISPLAY & JET ENVELOPE */}
      <InvestmentBentoGrid 
        onOpenInquiryModal={() => setIsInquiryModalOpen(true)}
      />

      <div className="w-full h-[1px] bg-gold-500/10" id="divider-bento-location" />

      {/* LOCATION INSIGHTS MAP COMPONENT */}
      <LocationInsights />

      <div className="w-full h-[1px] bg-gold-500/10" id="divider-location-roi" />

      {/* INTERACTIVE COMPREHENSIVE ROI MODELLING GRAPH */}
      <InvestmentRoiCalc 
        onOpenInquiryModal={handleOpenInquiryWithParams}
      />

      <div className="w-full h-[1px] bg-gold-500/10" id="divider-roi-floorplan" />

      {/* INTERACTIVE SPECS GALLERY CANVAS */}
      <FloorPlanGallery 
        onOpenInquiryModal={() => setIsInquiryModalOpen(true)}
      />

      <div className="w-full h-[1px] bg-gold-500/10" id="divider-floorplan-faq" />

      {/* INVESTOR ACCORDION FAQ PACKET */}
      <motion.section 
        id="faq-section" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="py-24 px-6 md:px-12 bg-charcoal-900 text-white relative"
      >
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-600/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto mb-16" id="faq-main-heading">
            <span className="text-[11px] uppercase font-mono tracking-widest text-gold-500 font-semibold block mb-2">
              ACQUISITION DEBATES
            </span>
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-white mb-4">
              Frequently Queried Questions
            </h2>
            <p className="text-charcoal-350 text-sm md:text-base">
              Honest transparent parameters regarding regulatory status, regional infrastructure, and acquisition timelines.
            </p>
          </motion.div>
          {/* Accordion List */}
          <motion.div variants={containerVariants} className="space-y-4" id="faq-accordions-group">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = activeFaqIndex === index;
              return (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  className="bg-charcoal-950/60 border border-gold-900/10 hover:border-gold-550/30 transition-all duration-300 overflow-hidden"
                >
                  <button
                    onClick={() => handleFaqToggle(index)}
                    className="w-full py-5 px-6 md:px-8 flex justify-between items-center text-left cursor-pointer select-none"
                  >
                    <span className="font-serif text-base md:text-lg text-white font-medium pr-4">
                      {item.question}
                    </span>
                    <span className="text-gold-500">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  <div 
                    className={`transition-all duration-500 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-[300px] border-t border-gold-900/10' : 'max-h-0'
                    }`}
                  >
                    <div className="py-5 px-6 md:px-8 text-xs md:text-sm text-charcoal-300 leading-relaxed text-left">
                      {item.answer}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      <div className="w-full h-[1px] bg-gold-500/10" id="divider-faq-cta" />

      {/* FINAL HIGH-FIDELITY CALL-TO-ACTION COVERBOARD */}
      <motion.section 
        id="closing-cta-section" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="py-24 px-6 md:px-12 bg-charcoal-950 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(197,160,89,0.08)_0%,transparent_60%)]" />
        
        <motion.div variants={itemVariants} className="max-w-3xl mx-auto z-10 relative">
          <span className="text-[10px] uppercase font-mono tracking-widest text-gold-500 font-bold block mb-3">
            SECURE YOUR ALLOTMENT PRIORITY
          </span>
          <h2 className="text-4xl md:text-5.5xl font-serif text-white tracking-tight mb-6">
            Preserve Capital in Yamuna Expressway's Tallest Landmark
          </h2>
          <p className="text-charcoal-300 text-sm md:text-base leading-relaxed mb-10">
            Fully furnished digital bento suites start at ₹77 Lakhs. Connect directly with an equity analyst to lock-in priority reservations with construction-linked payment schemes.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Magnetic range={90} strength={0.25} className="w-full sm:w-auto">
              <button
                onClick={() => setIsInquiryModalOpen(true)}
                className="w-full px-10 py-5 bg-gold-500 hover:bg-gold-400 text-charcoal-900 font-sans text-xs tracking-widest font-bold uppercase transition shadow-[0_10px_30px_rgba(197,160,89,0.2)] hover:shadow-[0_10px_40px_rgba(197,160,89,0.35)] cursor-pointer"
              >
                REQUEST PRE-LAUNCH SPEC SHEET
              </button>
            </Magnetic>
            
            <Magnetic range={90} strength={0.25} className="w-full sm:w-auto">
              <a
                href={`https://wa.me/${PROJECT_DETAILS.contactWhatsApp.replace(/[+\s]+/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-10 py-5 bg-transparent border border-gold-500/30 hover:border-gold-500 text-gold-500 font-sans text-xs tracking-widest font-bold uppercase transition flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4 text-gold-500" />
                <span>COMMUNICATE ON WHATSAPP</span>
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </motion.section>

      {/* ELEGANT PROFESSIONAL FOOTER LANDING */}
      <motion.footer 
        id="main-footer-landing" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-150px" }}
        variants={containerVariants}
        className="bg-charcoal-950 border-t border-gold-500/10 py-16 px-6 md:px-12 text-center relative"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Logo Name */}
          <motion.div variants={itemVariants} className="flex flex-col items-center mb-8">
            <span className="font-serif text-3xl md:text-4xl tracking-wider text-white font-bold">
              {PROJECT_DETAILS.name.toUpperCase()}
            </span>
            <p className="text-[11px] font-mono tracking-widest text-gold-500 uppercase mt-1">
              ARCHITECTURAL PRECISION & INSTITUTIONAL RELIABILITY
            </p>
          </motion.div>

          {/* Links Row */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-8 text-[11px] tracking-widest uppercase font-mono text-charcoal-400 mb-8 pb-8 border-b border-gold-900/5">
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold-500 transition-colors">RERA Compliance</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Site Map</a>
          </motion.div>

          {/* Legal RERA approval block */}
          <motion.div variants={itemVariants} className="max-w-3xl mx-auto mb-8 text-[10px] md:text-xs text-charcoal-500 leading-relaxed" id="footer-legal-disclosure">
            Disclaimer: Gaur Bento is licensed to and registered under UP-RERA No. {PROJECT_DETAILS.reraNumber}. All renders, dimensions, values, and calculations shown are simulated indicators representing pre-launch prospects, subject to minor layout updates. 1 Lakh = 100,000 INR. All investments in real estate hold regional capital appreciation thresholds.
          </motion.div>

          {/* Copyright, Admin Portal trigger switch */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-charcoal-600 gap-4">
            <p>© {new Date().getFullYear()} GAUR BENTO. ARCHITECTURAL PRECISION & DEVELOPER TRUST SYSTEM.</p>
            
            {/* Secret key switch to unseal live Leads Database CRM */}
            <button
              onClick={() => setIsBrokerPortalOpen(true)}
              className="flex items-center space-x-1 hover:text-gold-500 transition-colors opacity-70 hover:opacity-100 cursor-pointer"
              id="broker-vault-trigger"
            >
              <Lock className="w-3.5 h-3.5 text-gold-500" />
              <span>BROKER CRM LOGIN</span>
            </button>
          </motion.div>

        </div>
      </motion.footer>

      {/* MULTI-STEP LEAD REGISTER MODAL TRIGGER */}
      <AnimatePresence>
        {isInquiryModalOpen && (
          <LeadModal 
            isOpen={isInquiryModalOpen}
            onClose={() => {
              setIsInquiryModalOpen(false);
              setProspectusParams(null);
            }}
            onLeadSubmitted={() => setRefreshTrigger(prev => prev + 1)}
            prospectusParams={prospectusParams}
          />
        )}
      </AnimatePresence>

      {/* BROKER LEADS CRM PORTAL COVER SCREEN */}
      <AnimatePresence>
        {isBrokerPortalOpen && (
          <BrokerPortal 
            onClose={() => setIsBrokerPortalOpen(false)}
            onRefreshTrigger={refreshTrigger}
          />
        )}
      </AnimatePresence>

      {/* MOBILE STICKY FOOTER RAPID CONVERSION */}
      <StickyConversionBar 
        onOpenInquiryModal={() => setIsInquiryModalOpen(true)}
      />

      {/* EXIT INTENT PROMPT DRAWER */}
      <AnimatePresence>
        {showExitIntent && (
          <div 
            className="fixed inset-0 z-5xl flex items-center justify-center p-4 bg-charcoal-950/85 backdrop-blur-md"
            id="exit-intent-overlay"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="bg-charcoal-900 border-2 border-gold-500/30 text-white p-6 md:p-8 max-w-md w-full relative shadow-[0_20px_50px_rgba(197,160,89,0.15)] flex flex-col align-stretch"
              id="exit-intent-card"
            >
              {/* Close Button */}
              <button 
                onClick={() => setShowExitIntent(false)}
                className="absolute top-4 right-4 text-charcoal-450 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="inline-flex p-3 bg-gold-900/30 border border-gold-500/20 mb-4 rounded-full">
                  <Plane className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="font-serif text-2xl text-white tracking-tight leading-tight">
                  Before you leave!
                </h3>
                <p className="text-charcoal-350 text-xs mt-2 leading-relaxed">
                  Analyze how the upcoming <span className="text-gold-500 font-bold uppercase">Jewar Noida International Airport</span> is changing property valuation surcharges along Yamuna Expressway by 2027.
                </p>
                <p className="text-gold-400 font-bold font-mono text-[10px] uppercase mt-2">
                  Unlock the 'Jewar Airport Regional Impact Report'
                </p>
              </div>

              {!exitFormSuccess ? (
                <form onSubmit={handleExitFormSubmit} className="space-y-4 text-left">
                  {exitError && <p className="text-red-400 text-[11px] font-mono">{exitError}</p>}
                  
                  <div>
                    <input
                      type="text"
                      placeholder="My Full Name"
                      value={exitName}
                      onChange={(e) => setExitName(e.target.value)}
                      className="w-full bg-charcoal-950 border border-gold-900/10 focus:border-gold-500 text-xs py-3 px-4 outline-none text-white font-medium"
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      placeholder="My Business Email address"
                      value={exitEmail}
                      onChange={(e) => setExitEmail(e.target.value)}
                      className="w-full bg-charcoal-950 border border-gold-900/10 focus:border-gold-500 text-xs py-3 px-4 outline-none text-white font-medium"
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="My Call Phone Number"
                      value={exitPhone}
                      onChange={(e) => setExitPhone(e.target.value)}
                      className="w-full bg-charcoal-950 border border-gold-900/10 focus:border-gold-500 text-xs py-3 px-4 outline-none text-white font-medium"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-charcoal-900 font-sans text-xs tracking-widest font-bold uppercase transition"
                  >
                    DOWNLOAD COMPREHENSIVE STUDY
                  </button>
                </form>
              ) : (
                <div className="space-y-4 py-4 text-center">
                  <div className="flex justify-center text-emerald-400">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <h4 className="text-lg font-serif">Report Download Unlocked</h4>
                  <p className="text-xs text-charcoal-350">
                    Your clearance profile is approved. Use the secure link below to download your studies.
                  </p>
                  
                  <a
                    href="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
                    download="Jewar_Airport_Regional_Impact_Report.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 bg-gold-900/30 border border-gold-500 text-gold-400 font-mono text-xs font-semibold hover:bg-gold-500 hover:text-charcoal-900 transition flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD IMPACT STUDY (PDF)</span>
                  </a>

                  <button
                    onClick={() => setShowExitIntent(false)}
                    className="w-full py-3 bg-charcoal-950 hover:bg-white/5 border border-charcoal-800 text-charcoal-400 text-xs uppercase font-bold"
                  >
                    CONTINUE BROWSING
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
