/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plane, Trophy, Crown, Clapperboard, Home, Sofa, 
  MapPin, HelpCircle, Activity, ArrowRight, Eye, ChevronRight
} from 'lucide-react';
import { BENTO_GRID_ITEMS, FLOOR_PLANS, PROJECT_DETAILS } from '../data';

interface QuickViewItem {
  id: string;
  type: 'hero' | 'investment' | 'floorplan';
  title: string;
  subtitle: string;
  metric: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
}

export default function QuickViewIndicator() {
  const [activeItem, setActiveItem] = useState<QuickViewItem | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [hoveredSelf, setHoveredSelf] = useState<boolean>(false);

  useEffect(() => {
    // 1. Build list of items we are tracking
    const itemsToTrack: QuickViewItem[] = [
      // Hero (Top Landmark)
      {
        id: 'hero-visual-showcase-container',
        type: 'hero',
        title: PROJECT_DETAILS.name,
        subtitle: 'Landmark Icon',
        metric: '₹77L Onwards',
        description: 'Tallest iconic curved hybrid tower on Yamuna Expressway.',
        icon: <Activity className="w-4 h-4 text-gold-500" />,
        accentColor: 'border-gold-500/40 text-gold-400'
      },
      // Investment keys
      {
        id: 'bento-card-airport',
        type: 'investment',
        title: 'Noida Airport',
        subtitle: 'Key Advantage',
        metric: '15 Mins Drive',
        description: 'Direct infrastructure value multiplier for immediate rent potential.',
        icon: <Plane className="w-4 h-4 text-cyan-400" />,
        accentColor: 'border-cyan-500/40 text-cyan-400'
      },
      {
        id: 'bento-card-f1',
        type: 'investment',
        title: 'Buddh F1 Circuit',
        subtitle: 'Key Advantage',
        metric: 'Opposite Side',
        description: 'Prestigious premium racing node with major highway ingress.',
        icon: <Trophy className="w-4 h-4 text-emerald-400" />,
        accentColor: 'border-emerald-500/40 text-emerald-400'
      },
      {
        id: 'bento-card-clubhouse',
        type: 'investment',
        title: 'Luxury Clubhouse',
        subtitle: 'Key Advantage',
        metric: '45k Sq. Ft.',
        description: 'Lavish high-street club amenities and private community hubs.',
        icon: <Crown className="w-4 h-4 text-amber-500" />,
        accentColor: 'border-amber-500/40 text-amber-400'
      },
      {
        id: 'bento-card-film-city',
        type: 'investment',
        title: 'Film City Node',
        subtitle: 'Key Advantage',
        metric: 'Close Proximity',
        description: 'High corporate workspace and media hub rental demand.',
        icon: <Clapperboard className="w-4 h-4 text-purple-400" />,
        accentColor: 'border-purple-500/40 text-purple-400'
      },
      // Floor Plans
      {
        id: 'floor-plans',
        type: 'floorplan',
        title: 'Studio Type A',
        subtitle: 'Premium Floorplan',
        metric: '675 SQ. FT.',
        description: 'Cozy fully-furnished luxury suite with standard automation.',
        icon: <Home className="w-4 h-4 text-gold-500" />,
        accentColor: 'border-gold-500/40 text-gold-400'
      }
    ];

    // Setup IntersectionObserver
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -40% 0px', // focused center of screen
      threshold: 0.15
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      // Find the entry that is intersecting
      const intersectingEntries = entries.filter(e => e.isIntersecting);
      if (intersectingEntries.length > 0) {
        // Sort by bounding client rect to find topmost intersecting
        const primaryEntry = intersectingEntries[0];
        const matchedItem = itemsToTrack.find(item => item.id === primaryEntry.target.id);
        
        if (matchedItem) {
          // If we found a floor plan section page, try to fetch the active floor plan name dynamically
          if (matchedItem.id === 'floor-plans') {
            const activePlanTab = document.querySelector('#floor-plans-tab-selection button.bg-charcoal-950');
            if (activePlanTab) {
              const activePlanText = activePlanTab.textContent || 'Studio Plan';
              const matchedPlan = FLOOR_PLANS.find(p => p.name.toUpperCase() === activePlanText.trim().toUpperCase()) || FLOOR_PLANS[0];
              
              setActiveItem({
                id: 'floor-plans',
                type: 'floorplan',
                title: matchedPlan.name,
                subtitle: 'Active Layout Spec',
                metric: `${matchedPlan.areaSqFt} SQ. FT.`,
                description: `Equipped with custom modular cabinetry, smart automation, and expected ${matchedPlan.estimatedYield} yield.`,
                icon: <Sofa className="w-4 h-4 text-gold-500" />,
                accentColor: 'border-gold-500/40 text-gold-400'
              });
            } else {
              setActiveItem(matchedItem);
            }
          } else {
            setActiveItem(matchedItem);
          }
          setIsVisible(true);
        }
      } else {
        // Fallback: If nothing is intersecting under our tight margin, check scroll position
        const scrollTop = window.scrollY;
        if (scrollTop < 300) {
          // Active Hero item
          const heroItem = itemsToTrack.find(item => item.id === 'hero-visual-showcase-container');
          if (heroItem) {
            setActiveItem(heroItem);
            setIsVisible(true);
          }
        }
      }
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    // Observe each DOM element we care about
    itemsToTrack.forEach(item => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    // Also monitor tab buttons clicks on floorplans section, to immediately sync
    const handleTabClick = () => {
      setTimeout(() => {
        const floorPlansElement = document.getElementById('floor-plans');
        if (floorPlansElement && floorPlansElement.getBoundingClientRect().top < window.innerHeight && floorPlansElement.getBoundingClientRect().bottom > 0) {
          const activePlanTab = document.querySelector('#floor-plans-tab-selection button.bg-charcoal-950');
          if (activePlanTab) {
            const activePlanText = activePlanTab.textContent || 'Studio Plan';
            const matchedPlan = FLOOR_PLANS.find(p => p.name.toUpperCase() === activePlanText.trim().toUpperCase()) || FLOOR_PLANS[0];
            setActiveItem({
              id: 'floor-plans',
              type: 'floorplan',
              title: matchedPlan.name,
              subtitle: 'Active Layout Spec',
              metric: `${matchedPlan.areaSqFt} SQ. FT.`,
              description: `Equipped with custom modular cabinetry, smart automation, and expected ${matchedPlan.estimatedYield} yield.`,
              icon: <Sofa className="w-4 h-4 text-gold-500" />,
              accentColor: 'border-gold-500/40 text-gold-400'
            });
          }
        }
      }, 100);
    };

    const tabButtons = document.querySelectorAll('#floor-plans-tab-selection button');
    tabButtons.forEach(btn => btn.addEventListener('click', handleTabClick));

    // Cleanup
    return () => {
      observer.disconnect();
      tabButtons.forEach(btn => btn.removeEventListener('click', handleTabClick));
    };
  }, []);

  // Monitor scrolling to hide indicator at extreme bottom
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      // Hide quick view inside the footer or real bottom
      if (scrollTop > totalHeight - 400) {
        setIsVisible(false);
      } else if (scrollTop > 150) {
        setIsVisible(true);
      } else {
        // At the very top, keep visible but showcasing hero
        setIsVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTarget = () => {
    if (!activeItem) return;
    const element = document.getElementById(activeItem.id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && activeItem && (
        <motion.div
          id="scroll-quick-view-floating-widget"
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 50, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed right-4 md:right-8 top-[32%] md:top-[40%] text-left z-40 hidden sm:flex flex-col items-end group"
          onMouseEnter={() => setHoveredSelf(true)}
          onMouseLeave={() => setHoveredSelf(false)}
        >
          {/* Main Floating Card */}
          <div 
            onClick={handleScrollToTarget}
            className="flex items-center space-x-3 bg-charcoal-900/90 backdrop-blur-xl border border-gold-900/40 p-3.5 pr-4 rounded-sm shadow-[0_15px_40px_rgba(0,0,0,0.6)] cursor-pointer hover:border-gold-500/40 transition-all duration-300 max-w-[280px]"
          >
            {/* Visual glow indicator */}
            <div className={`w-8 h-8 rounded-full border bg-charcoal-950 flex items-center justify-center flex-shrink-0 relative ${activeItem.accentColor}`}>
              <div className="absolute inset-0 rounded-full bg-current opacity-5 animate-ping" />
              {activeItem.icon}
            </div>

            {/* Content text */}
            <div className="flex flex-col select-none min-w-[130px] max-w-[190px]">
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[8px] font-mono tracking-widest text-gold-500 uppercase font-black">
                  {activeItem.subtitle}
                </span>
                <span className="text-[9px] font-mono text-white/50 px-1 py-0.5 bg-white/5">
                  {activeItem.metric}
                </span>
              </div>
              <h4 className="text-xs font-serif text-white font-bold tracking-tight mt-0.5 truncate flex items-center justify-between">
                <span>{activeItem.title}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-gold-400 translate-x-1" />
              </h4>
            </div>
          </div>

          {/* Interactive expansion drawer detailing exactly what is currently being rendered */}
          <AnimatePresence>
            {hoveredSelf && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                className="mt-2.5 w-[250px] bg-charcoal-900/95 backdrop-blur-2xl border border-gold-900/40 p-4 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-left"
              >
                <div className="text-[9px] font-mono text-gold-500 uppercase font-bold tracking-widest mb-1">
                  Active Highlight Analysis
                </div>
                <p className="text-xs text-charcoal-300 leading-relaxed font-sans mb-3">
                  {activeItem.description}
                </p>
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-charcoal-450">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3 text-gold-500" /> Auto-tracking
                  </span>
                  <span>Click to Focus</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
