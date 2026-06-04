/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Sliders, 
  TrendingUp, 
  Info, 
  Download, 
  Landmark, 
  ArrowUpRight, 
  CheckCircle, 
  Volume2, 
  VolumeX,
  Coins
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';

interface RoiCalcProps {
  onOpenInquiryModal: (params?: { investmentAmt: number; yieldRate: number }) => void;
}

// Global browser audio context instance for lazy activation
let audioCtx: AudioContext | null = null;

// Premium physical tactile tick synthesizer
const playTactileTick = (frequencyMultiplier = 1.0) => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.type = 'sine';

    // Premium high-end acoustic tick sound: rapid sweeping sine wave starting at high-pitch down to a subtle thud
    const baseFreq = 1600 * frequencyMultiplier;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.012);

    // Dynamic micro-volume envelope so it is perfectly tactile and never loud or annoying
    gainNode.gain.setValueAtTime(0.01, now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.015);
  } catch (error) {
    console.debug('Haptic tick synthesizer bypassed:', error);
  }
};

// Formatting helper for currency in INR
const formatIndianCurrency = (num: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(num);
};

// Convert large numbers into readable Lakh/Crore labels (e.g. ₹ 1.5 Cr, ₹ 10 L)
const formatCompactIndian = (num: number) => {
  if (num >= 10000000) {
    const crVal = num / 10000000;
    return `₹ ${crVal.toFixed(2).replace(/\.00$/, '')} Cr`;
  } else if (num >= 100000) {
    const lakhVal = num / 100000;
    return `₹ ${lakhVal.toFixed(1).replace(/\.0$/, '')} L`;
  }
  return `₹ ${Math.round(num).toLocaleString('en-IN')}`;
};

// Custom interactive tooltip matching the premium charcoal and gold aesthetic
interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-charcoal-950/95 border border-gold-500/40 p-4 rounded-xs shadow-2xl relative select-none font-sans min-w-[210px] backdrop-blur-md z-50">
        <div className="absolute -top-2 left-4 px-2 py-0.5 bg-gold-500 text-[6px] font-mono text-charcoal-950 uppercase tracking-widest font-black leading-none rounded-2xs">
          Financial Node
        </div>
        <p className="text-[10px] font-mono text-gold-400 uppercase tracking-widest font-bold">
          {data.yearLabel} PROJECTIONS
        </p>
        <p className="text-sm font-serif font-extrabold text-white mt-1 border-b border-white/5 pb-2 mb-2">
          {formatIndianCurrency(data.value).replace(/₹/, '₹ ')}
        </p>
        <div className="flex flex-col gap-1.5 text-[9px] font-mono leading-none">
          <div className="flex justify-between items-center text-charcoal-300">
            <span>Asset Valuation:</span>
            <span className="font-semibold text-white">{formatCompactIndian(data.propertyVal)}</span>
          </div>
          <div className="flex justify-between items-center text-charcoal-300">
            <span>Cumulative Rent:</span>
            <span className="font-semibold text-emerald-400">+{formatCompactIndian(data.cumRent)}</span>
          </div>
          <div className="mt-1 pt-1.5 border-t border-gold-900/10 flex justify-between items-center font-bold text-gold-500">
            <span>Gain Multiplier:</span>
            <span>+{data.percentage}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

// Premium High-Performance Interactive Count Up Animation Component
interface AnimatedCounterProps {
  value: number;
  formatter: (v: number) => string;
  duration?: number;
}

function AnimatedCounter({ value, formatter, duration = 800 }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValueRef = useRef(value);
  const startTimeRef = useRef<number | null>(null);
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    const startVal = previousValueRef.current;
    const endVal = value;
    if (startVal === endVal) {
      setDisplayValue(endVal);
      return;
    }

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic curves for professional finish
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = startVal + (endVal - startVal) * easeProgress;

      setDisplayValue(currentVal);

      if (progress < 1) {
        requestRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayValue(endVal);
        previousValueRef.current = endVal;
        startTimeRef.current = null;
      }
    };

    startTimeRef.current = null;
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [value, duration]);

  useEffect(() => {
    previousValueRef.current = displayValue;
  }, [displayValue]);

  return <span>{formatter(displayValue)}</span>;
}

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    }
  }
};

const blockVariants: any = {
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

type ProjectionMode = 'appreciation' | 'rental' | 'integrated';

export default function InvestmentRoiCalc({ onOpenInquiryModal }: RoiCalcProps) {
  const [investmentAmt, setInvestmentAmt] = useState<number>(15000000); 
  const [yieldRate, setYieldRate] = useState<number>(8.5); 
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [projectionMode, setProjectionMode] = useState<ProjectionMode>('integrated');
  const [hasEnteredViewport, setHasEnteredViewport] = useState<boolean>(false);

  // Responsive slider audio synthesizers
  const handleInvestmentChange = (val: number) => {
    if (val !== investmentAmt) {
      setInvestmentAmt(val);
      if (audioEnabled) {
        const pitchScaling = 0.6 + (val / 100000000) * 0.9;
        playTactileTick(pitchScaling);
      }
    }
  };

  const handleYieldChange = (val: number) => {
    if (val !== yieldRate) {
      setYieldRate(val);
      if (audioEnabled) {
        const pitchScaling = 0.5 + (val / 16.0) * 0.9;
        playTactileTick(pitchScaling);
      }
    }
  };

  const selectProjectionMode = (mode: ProjectionMode) => {
    setProjectionMode(mode);
    if (audioEnabled) {
      playTactileTick(mode === 'appreciation' ? 0.9 : mode === 'rental' ? 1.1 : 1.3);
    }
  };

  // Implied annual capital appreciation rate (13.7145% p.a.)
  const annualAppreciation = 13.7145; 

  const animatedInvestmentBase = hasEnteredViewport ? investmentAmt : 0;
  const animatedYieldRateBase = hasEnteredViewport ? yieldRate : 0;

  // Yearly computations
  const monthlyIncome = (animatedInvestmentBase * (animatedYieldRateBase / 100)) / 12;
  
  // Accumulated rents with standard commercial 6% yearly escalation
  let fiveYearCumRental = 0;
  const initialRentYearly = animatedInvestmentBase * (animatedYieldRateBase / 100);
  for (let y = 1; y <= 5; y++) {
    fiveYearCumRental += initialRentYearly * Math.pow(1.06, y - 1);
  }
  fiveYearCumRental = Math.round(fiveYearCumRental);

  const fiveYearAssetValue = Math.round(animatedInvestmentBase * Math.pow(1 + (hasEnteredViewport ? annualAppreciation : 0) / 100, 5));
  const netAppreciationOnly = fiveYearAssetValue - animatedInvestmentBase;

  const totalIntegratedValue = fiveYearAssetValue + fiveYearCumRental;
  const totalFinancialBenefit = totalIntegratedValue - animatedInvestmentBase;

  // Sophisticated yield indicators
  const dynamicEquityMultiple = animatedInvestmentBase > 0 ? (totalIntegratedValue / animatedInvestmentBase) : 1;
  const dynamicAnnualizedIrr = animatedInvestmentBase > 0 ? (Math.pow(totalIntegratedValue / animatedInvestmentBase, 1 / 5) - 1) * 100 : 0;

  // Active view outputs
  const activeModeBenefit = projectionMode === 'appreciation' 
    ? netAppreciationOnly 
    : projectionMode === 'rental' 
      ? fiveYearCumRental 
      : totalFinancialBenefit;

  const activeModeTotalValue = projectionMode === 'appreciation' 
    ? fiveYearAssetValue 
    : projectionMode === 'rental' 
      ? fiveYearCumRental 
      : totalIntegratedValue;

  const activeModeReturnPercent = animatedInvestmentBase > 0 
    ? Math.round((activeModeBenefit / animatedInvestmentBase) * 100) 
    : 0;

  // 5 Year ledger array for Recharts rendering & Table Data
  const chartData = Array.from({ length: 6 }, (_, idx) => {
    const yrPropertyVal = Math.round(animatedInvestmentBase * Math.pow(1 + (hasEnteredViewport ? annualAppreciation : 0) / 100, idx));
    
    let yrCumRent = 0;
    const baseAnnualRent = animatedInvestmentBase * (animatedYieldRateBase / 100);
    for (let u = 1; u <= idx; u++) {
      yrCumRent += baseAnnualRent * Math.pow(1.06, u - 1);
    }
    yrCumRent = Math.round(yrCumRent);

    const yrIntegratedVal = yrPropertyVal + yrCumRent;

    let plotVal = yrIntegratedVal;
    let growthPercent = 0;

    if (projectionMode === 'appreciation') {
      plotVal = yrPropertyVal;
      growthPercent = animatedInvestmentBase > 0 ? Math.round(((yrPropertyVal - animatedInvestmentBase) / animatedInvestmentBase) * 100) : 0;
    } else if (projectionMode === 'rental') {
      plotVal = yrCumRent;
      growthPercent = animatedInvestmentBase > 0 ? Math.round((yrCumRent / animatedInvestmentBase) * 100) : 0;
    } else {
      plotVal = yrIntegratedVal;
      growthPercent = animatedInvestmentBase > 0 ? Math.round(((yrIntegratedVal - animatedInvestmentBase) / animatedInvestmentBase) * 100) : 0;
    }

    return {
      yearNumber: idx,
      yearLabel: `Year ${idx}`,
      propertyVal: yrPropertyVal,
      cumRent: yrCumRent,
      integratedVal: yrIntegratedVal,
      value: plotVal,
      percentage: growthPercent
    };
  });

  const getCorporateGrade = (rate: number) => {
    if (rate >= 11.5) return { grade: "AAA Prime Retail Anchor", text: "Maximum Commercial Cashflow Output Profile" };
    if (rate >= 8.5) return { grade: "AA+ Institutional Class-A", text: "Premium High-Street Core Rental Yield" };
    if (rate >= 6.5) return { grade: "A Stable Yield Portfolio", text: "Grade-A Consistent Cash Flow Asset" };
    return { grade: "Sovereign Low-Risk Core Asset", text: "Protected Multi-Generational Asset Reserve" };
  };

  const gradeDetails = getCorporateGrade(yieldRate);

  return (
    <motion.section 
      id="calculator" 
      initial="hidden"
      whileInView="visible"
      onViewportEnter={() => setHasEnteredViewport(true)}
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="py-24 px-6 md:px-12 bg-charcoal-900 text-white border-y border-gold-500/10 relative overflow-hidden"
    >
      {/* Background Decorative Radials */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-gold-600/5 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute -bottom-20 right-1/4 w-[500px] h-[500px] bg-emerald-500/3 blur-[180px] rounded-full pointer-events-none z-0" />
      <div className="absolute inset-x-0 bottom-0 top-1/2 bg-[linear-gradient(to_bottom,transparent_0%,rgba(9,9,11,0.85)_100%)] z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Elegant Primary Header Block */}
        <div className="text-center md:text-left mb-16 select-none" id="dashboard-header">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-400/10 border border-gold-500/20 rounded-full mb-3">
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-pulse" />
            <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-gold-400 font-extrabold">
              Elite Asset Simulation Dashboard
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-5.5xl text-white font-bold tracking-tight mb-4">
            Interactive Investment Intelligence
          </h2>
          <p className="text-charcoal-450 text-sm md:text-base max-w-3xl leading-relaxed font-sans">
            Forecast your high-street portfolio vectors in real-time. Toggle calculations to isolate structural asset appreciation, cumulative lease payouts with 6% annual escalation, or combined absolute returns.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start" id="calc-workspace">
          
          {/* Left Column Box (Col 5): Parameters & Sliders */}
          <motion.div 
            variants={blockVariants}
            className="lg:col-span-5 bg-charcoal-950/75 border border-gold-500/15 p-8 md:p-10 flex flex-col justify-between rounded-md relative shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-md" 
            id="calc-sliders-container"
          >
            <div>
              {/* Category & Audio feedback switch */}
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5 select-none">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-gold-500" />
                  <span className="text-[10px] font-mono tracking-[0.25em] text-gold-500 font-extrabold uppercase">
                    PROJECTION PARAMETERS
                  </span>
                </div>
                
                <button 
                  onClick={() => {
                    const nextState = !audioEnabled;
                    setAudioEnabled(nextState);
                    if (nextState) {
                      playTactileTick(1.0);
                    }
                  }}
                  className={`p-1.5 rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer ${
                    audioEnabled 
                      ? 'border-gold-500/30 text-gold-500 hover:bg-gold-500/10' 
                      : 'border-white/10 text-charcoal-500 hover:text-charcoal-350 hover:bg-white/5'
                  }`}
                  title={audioEnabled ? "Mute tactile slider ticks" : "Activate tactile slider ticks"}
                >
                  {audioEnabled ? <Volume2 className="w-4 h-4 text-gold-500" /> : <VolumeX className="w-4 h-4 text-charcoal-550" />}
                </button>
              </div>

              {/* Slider 1: Capital Allocation */}
              <div className="mb-10 text-left" id="calc-slider-investment">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[9px] font-mono tracking-[0.15em] text-charcoal-300 font-extrabold uppercase">
                    CAPITAL ALLOCATION
                  </span>
                  <span className="bg-gold-500/10 border border-gold-500/20 px-3 py-1 text-[10px] font-mono font-bold text-gold-500 rounded-2xs select-none">
                    <AnimatedCounter value={investmentAmt} formatter={formatCompactIndian} />
                  </span>
                </div>
                <div className="font-serif text-3.5xl lg:text-4xl font-extrabold text-white tracking-tight mb-4 select-all">
                  <AnimatedCounter value={investmentAmt} formatter={(v) => formatIndianCurrency(v).replace(/₹/, '₹ ')} />
                </div>
                <input
                  type="range"
                  min="2500000" // 25 Lakhs Min Limit
                  max="100000000" // 10 Crores Max Limit
                  step="500000" // 5 Lakh jumps
                  value={investmentAmt}
                  onChange={(e) => handleInvestmentChange(Number(e.target.value))}
                  className="w-full h-1 bg-charcoal-800 rounded-lg appearance-none cursor-pointer accent-gold-500 hover:accent-gold-400 focus:outline-none"
                  style={{
                    background: `linear-gradient(to right, #C5A059 0%, #C5A059 ${((investmentAmt - 2500000) / 97500000) * 100}%, #1f1f23 ${((investmentAmt - 2500000) / 97500000) * 100}%, #1f1f23 100%)`
                  }}
                />
                <div className="flex justify-between text-[9px] font-mono text-charcoal-500 font-bold uppercase mt-3">
                  <span>{formatCompactIndian(2500000)}</span>
                  <span>{formatCompactIndian(100000000)}</span>
                </div>
              </div>

              {/* Slider 2: Yield Rate */}
              <div className="mb-10 text-left" id="calc-slider-yield">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[9px] font-mono tracking-[0.15em] text-charcoal-350 font-extrabold uppercase">
                    SIMULATED PASSIVE YIELD
                  </span>
                  <span className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-[10px] font-mono font-bold text-emerald-400 rounded-2xs select-none">
                    <AnimatedCounter value={yieldRate} formatter={(v) => `${v.toFixed(1)}% p.a.`} />
                  </span>
                </div>
                <div className="font-serif text-3.5xl lg:text-4xl font-extrabold text-white tracking-tight mb-4 select-all">
                  <AnimatedCounter value={yieldRate} formatter={(v) => `${v.toFixed(1)}%`} />
                </div>
                <input
                  type="range"
                  min="4.0"
                  max="16.0"
                  step="0.1"
                  value={yieldRate}
                  onChange={(e) => handleYieldChange(parseFloat(e.target.value))}
                  className="w-full h-1 bg-charcoal-800 rounded-lg appearance-none cursor-pointer accent-gold-500 hover:accent-gold-400 focus:outline-none"
                  style={{
                    background: `linear-gradient(to right, #C5A059 0%, #C5A059 ${((yieldRate - 4) / 12) * 100}%, #1f1f23 ${((yieldRate - 4) / 12) * 100}%, #1f1f23 100%)`
                  }}
                />
                <div className="flex justify-between text-[9px] font-mono text-charcoal-500 font-bold uppercase mt-3">
                  <span>4.0%</span>
                  <span>16.0%</span>
                </div>
              </div>

              {/* Sophisticated Corporate Yield Descriptor Badge */}
              <div className="p-4 bg-charcoal-900 border border-gold-500/10 rounded-sm mb-6 flex items-start gap-3.5 select-none text-left">
                <div className="p-2 bg-gold-400/10 border border-gold-500/25 rounded-2xs mt-0.5 text-gold-400">
                  <Landmark className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <span className="block text-[8px] font-mono tracking-[0.15em] text-gold-500 uppercase font-black leading-none mb-1">
                    ASSET RENTAL PROFILE
                  </span>
                  <span className="block text-xs font-serif font-extrabold text-white mb-0.5">
                    {gradeDetails.grade}
                  </span>
                  <span className="block text-[9px] font-sans text-charcoal-450 leading-tight">
                    {gradeDetails.text}
                  </span>
                </div>
              </div>

            </div>

            {/* Structured Disclaimer */}
            <div className="pt-6 border-t border-white/5 bg-charcoal-950/40 p-4 rounded-xs text-left" id="calc-disclaimer-box">
              <div className="flex items-start space-x-3">
                <Info className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-[10px] text-charcoal-450 leading-relaxed font-sans font-medium">
                  Capital Appreciation is modeled at a stable compounding average of {annualAppreciation.toFixed(2)}% derived from commercial high-street benchmark index data along Yamuna Expressway. Compounded lease payouts assume a 6% annual Rent Escalation metric.
                </span>
              </div>
            </div>

          </motion.div>

          {/* Right Column Box (Col 7): High-Fidelity Fintech Metrics & Charts */}
          <motion.div 
            variants={blockVariants}
            className="lg:col-span-7 flex flex-col justify-between h-full space-y-6 text-left" 
            id="calc-outputs-container"
          >
            {/* Elegant Segmented Controller to Toggle Projections */}
            <div className="bg-charcoal-950/85 p-1.5 border border-gold-500/15 rounded-md flex flex-wrap gap-1 items-center shadow-lg" id="fintech-tabs">
              <button
                onClick={() => selectProjectionMode('integrated')}
                className={`flex-1 py-3.5 px-4 text-center rounded-sm font-mono text-[9px] tracking-wider uppercase font-extrabold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  projectionMode === 'integrated'
                    ? 'bg-gold-500 text-charcoal-950 shadow-md scale-102 font-black'
                    : 'text-charcoal-405 hover:text-white hover:bg-white/5'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Integrated Yield</span>
              </button>
              <button
                onClick={() => selectProjectionMode('appreciation')}
                className={`flex-1 py-3.5 px-4 text-center rounded-sm font-mono text-[9px] tracking-wider uppercase font-extrabold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  projectionMode === 'appreciation'
                    ? 'bg-gold-500 text-charcoal-950 shadow-md scale-102 font-black'
                    : 'text-charcoal-405 hover:text-white hover:bg-white/5'
                }`}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>Asset Growth</span>
              </button>
              <button
                onClick={() => selectProjectionMode('rental')}
                className={`flex-1 py-3.5 px-4 text-center rounded-sm font-mono text-[9px] tracking-wider uppercase font-extrabold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  projectionMode === 'rental'
                    ? 'bg-gold-500 text-charcoal-950 shadow-md scale-102 font-black'
                    : 'text-charcoal-405 hover:text-white hover:bg-white/5'
                }`}
              >
                <Coins className="w-3.5 h-3.5" />
                <span>Lease Payouts</span>
              </button>
            </div>

            {/* Dynamic Numeric KPIs Card Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="kpi-grid">
              {/* Card 1: Rental Cash Flow */}
              <div className="bg-charcoal-950/75 border border-gold-500/10 p-5 rounded-md hover:border-gold-500/20 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <span className="text-[8px] font-mono tracking-[0.15em] text-charcoal-400 uppercase font-bold block mb-1">
                    MONTHLY CASH FLOW
                  </span>
                  <p className="font-serif text-xl sm:text-2xl text-white font-extrabold tracking-tight mt-1">
                    <AnimatedCounter value={monthlyIncome} formatter={(v) => formatIndianCurrency(v).replace(/₹/, '₹ ')} />
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-emerald-400 leading-none">
                  <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Consistent
                  </span>
                  <span className="text-charcoal-450 font-medium">p.m. return</span>
                </div>
              </div>

              {/* Card 2: 5Y Net profit accumulation */}
              <div className="bg-charcoal-950/75 border border-gold-500/10 p-5 rounded-md hover:border-gold-500/20 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <span className="text-[8px] font-mono tracking-[0.15em] text-charcoal-400 uppercase font-bold block mb-1">
                    5-YEAR NET PROFIT
                  </span>
                  <p className="font-serif text-xl sm:text-2xl text-gold-500 font-extrabold tracking-tight mt-1">
                    <AnimatedCounter value={activeModeBenefit} formatter={(v) => formatIndianCurrency(v).replace(/₹/, '₹ ')} />
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-gold-400 leading-none">
                  <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    +{activeModeReturnPercent}%
                  </span>
                  <span className="text-charcoal-450 font-medium font-mono">cumulative</span>
                </div>
              </div>

              {/* Card 3: Year 5 Portfolio Peak value */}
              <div className="bg-charcoal-950/75 border border-gold-500/10 p-5 rounded-md hover:border-gold-500/20 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <span className="text-[8px] font-mono tracking-[0.15em] text-charcoal-400 uppercase font-bold block mb-1">
                    ASSET VALUATION AT 5Y
                  </span>
                  <p className="font-serif text-xl sm:text-2xl text-white font-extrabold tracking-tight mt-1">
                    <AnimatedCounter value={activeModeTotalValue} formatter={(v) => formatIndianCurrency(v).replace(/₹/, '₹ ')} />
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-gold-550 leading-none">
                  <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Target Val.
                  </span>
                  <span className="text-charcoal-450 font-medium font-mono">maturity</span>
                </div>
              </div>
            </div>

            {/* Recharts Graphical Display Box */}
            <div className="bg-charcoal-950/75 border border-gold-500/15 p-6 md:p-8 rounded-md relative shadow-xl hover:border-gold-500/25 transition-colors duration-500 select-none" id="calc-growth-chart-box">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
                <div>
                  <h4 className="text-[9px] font-mono tracking-[0.2em] text-gold-500 font-extrabold uppercase mb-1">
                    PROJECTED WEALTH ACCUMULATION CURVE (60 MONTHS)
                  </h4>
                  <span className="text-[11px] font-sans text-charcoal-450">
                    Plotting {projectionMode === 'integrated' ? 'Combined Return Portfolio' : projectionMode === 'appreciation' ? 'Compounding Land Value Appreciation Only' : 'Lease Inflow Aggregations'}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-[9px] font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-gold-400" />
                    <span className="text-charcoal-400">Trajectory Line</span>
                  </div>
                  {projectionMode === 'integrated' && (
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-0 border-t-2 border-emerald-400 border-dashed" />
                      <span className="text-charcoal-400">Lease Yield Component</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="h-[250px] w-full" id="calc-recharts-chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  {projectionMode === 'rental' ? (
                    <BarChart
                      key={`rental-${hasEnteredViewport}`}
                      data={chartData}
                      margin={{ top: 15, right: 10, left: 10, bottom: 0 }}
                    >
                      <CartesianGrid stroke="#1f1f23" strokeDasharray="3 3" vertical={false} />
                      <XAxis 
                        dataKey="yearLabel" 
                        stroke="#52525b" 
                        fontSize={9} 
                        fontFamily="monospace" 
                        tickLine={false} 
                        axisLine={{ stroke: '#27272a', strokeWidth: 1 }}
                        dy={8}
                      />
                      <YAxis 
                        stroke="#52525b" 
                        fontSize={9} 
                        fontFamily="monospace" 
                        tickLine={false} 
                        axisLine={{ stroke: '#27272a', strokeWidth: 1 }}
                        tickFormatter={(val) => formatCompactIndian(val).replace(/₹\s?/, '')}
                        width={45}
                      />
                      <Tooltip 
                        content={<CustomTooltip />}
                        cursor={{ fill: 'rgba(197,160,89,0.04)' }}
                      />
                      <Bar
                        dataKey="value"
                        fill="#C5A059"
                        radius={[2, 2, 0, 0]}
                        animationDuration={1500}
                        maxBarSize={45}
                        fillOpacity={0.85}
                      />
                    </BarChart>
                  ) : (
                    <AreaChart
                      key={`${projectionMode}-${hasEnteredViewport}`}
                      data={chartData}
                      margin={{ top: 15, right: 10, left: 10, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="gold-recharts-area-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#C5A059" stopOpacity={0.25}/>
                          <stop offset="95%" stopColor="#09090b" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#1f1f23" strokeDasharray="3 3" vertical={false} />
                      <XAxis 
                        dataKey="yearLabel" 
                        stroke="#52525b" 
                        fontSize={9} 
                        fontFamily="monospace" 
                        tickLine={false} 
                        axisLine={{ stroke: '#27272a', strokeWidth: 1 }}
                        dy={8}
                      />
                      <YAxis 
                        stroke="#52525b" 
                        fontSize={9} 
                        fontFamily="monospace" 
                        tickLine={false} 
                        axisLine={{ stroke: '#27272a', strokeWidth: 1 }}
                        tickFormatter={(val) => formatCompactIndian(val).replace(/₹\s?/, '')}
                        width={45}
                      />
                      <Tooltip 
                        content={<CustomTooltip />}
                        cursor={{ stroke: '#C5A059', strokeWidth: 1, strokeDasharray: '4 4' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#C5A059" 
                        strokeWidth={2.5} 
                        fillOpacity={1} 
                        fill="url(#gold-recharts-area-grad)"
                        activeDot={{ r: 5, fill: '#C5A059', stroke: '#09090b', strokeWidth: 2 }}
                        animationDuration={1300}
                        animationEasing="ease-out"
                      />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </div>

            </div>

            {/* Advanced Analytical Valuation Ledger Card */}
            <div className="bg-charcoal-950/60 border border-gold-500/10 rounded-md p-6 relative overflow-hidden" id="dashboard-analytics-ledger">
              <span className="block text-[8px] font-mono tracking-[0.15em] text-gold-500 font-extrabold uppercase mb-4 leading-none select-none">
                FINTECH VALUE LEDGER & COMPREHENSIVE FORECAST
              </span>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left select-none">
                <div className="p-3 border border-white/5 bg-charcoal-950/20 rounded-xs">
                  <span className="block text-[7px] font-mono text-charcoal-400 font-extrabold uppercase tracking-widest leading-none mb-1.5">
                    INTERNAL IRR MODEL
                  </span>
                  <span className="font-mono text-xs font-bold text-white leading-none block">
                    <AnimatedCounter value={dynamicAnnualizedIrr} formatter={(v) => `${v.toFixed(2)}% p.a.`} />
                  </span>
                </div>
                <div className="p-3 border border-white/5 bg-charcoal-950/20 rounded-xs">
                  <span className="block text-[7px] font-mono text-charcoal-400 font-extrabold uppercase tracking-widest leading-none mb-1.5">
                    EQUITY MULTIPLE
                  </span>
                  <span className="font-mono text-xs font-bold text-gold-400 leading-none block">
                    <AnimatedCounter value={dynamicEquityMultiple} formatter={(v) => `${v.toFixed(2)}x`} />
                  </span>
                </div>
                <div className="p-3 border border-white/5 bg-charcoal-950/20 rounded-xs">
                  <span className="block text-[7px] font-mono text-charcoal-400 font-extrabold uppercase tracking-widest leading-none mb-1.5">
                    5Y RENTAL TOTAL
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-400 leading-none block">
                    <AnimatedCounter value={fiveYearCumRental} formatter={formatCompactIndian} />
                  </span>
                </div>
                <div className="p-3 border border-white/5 bg-charcoal-950/20 rounded-xs">
                  <span className="block text-[7px] font-mono text-charcoal-400 font-extrabold uppercase tracking-widest leading-none mb-1.5">
                    COMBINED BENEFIT
                  </span>
                  <span className="font-mono text-xs font-bold text-white leading-none block">
                    <AnimatedCounter value={totalFinancialBenefit} formatter={formatCompactIndian} />
                  </span>
                </div>
              </div>

              {/* RERA and Security Specifications */}
              <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between text-[8px] font-mono text-charcoal-500 gap-2 leading-none select-none">
                <span>RERA Registration No: UPRERAPRJ5500 - Sector 19, Yamuna Expressway</span>
                <span>Active Vault: Indian Rupee (INR) Projections</span>
              </div>
            </div>

            {/* Strategic Action Button */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center" id="calc-action-row">
              <button
                onClick={() => onOpenInquiryModal({ investmentAmt, yieldRate })}
                className="w-full py-5 bg-gold-500 hover:bg-gold-450 text-charcoal-950 font-sans text-xs tracking-[0.2em] font-extrabold uppercase transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer shadow-[0_10px_30px_rgba(197,160,89,0.2)] rounded-xs transform active:scale-99 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-charcoal-950 stroke-[3]" />
                <span>DOWNLOAD COMPREHENSIVE INVESTOR PROSPECTUS</span>
              </button>
            </div>

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}
