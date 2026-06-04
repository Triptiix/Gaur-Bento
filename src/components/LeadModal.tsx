/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, ShieldCheck, Download, CheckCircle, HelpCircle, User, Phone, Mail } from 'lucide-react';
import { saveLeadLocal } from '../firebase';
import { PROJECT_DETAILS } from '../data';
import { jsPDF } from 'jspdf';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLeadSubmitted?: () => void; // call callback to update parent state lists
  prospectusParams?: { investmentAmt: number; yieldRate: number } | null;
}

export default function LeadModal({ isOpen, onClose, onLeadSubmitted, prospectusParams }: LeadModalProps) {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '₹75L - ₹90L',
    timeline: 'Immediate (0-3 Months)',
    purpose: 'investment' as 'investment' | 'self_use' | 'undecided',
    nriStatus: false
  });
  const [errorMessage, setErrorMessage] = useState('');

  // Premium PDF Constructor utilizing simulated constraints
  const generateCustomPdf = () => {
    if (!prospectusParams) return;

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const amt = prospectusParams.investmentAmt;
    const rate = prospectusParams.yieldRate;
    
    // Exact structural math modeling
    const monthlyCashFlow = (amt * (rate / 100)) / 12;
    const fiveYearCumRental = monthlyCashFlow * 12 * 5;
    const appreciationRate = 8.0; // 8% compound standard
    const fiveYearAppreciatedValue = amt * Math.pow(1 + appreciationRate / 100, 5);
    const capitalAppreciationGain = fiveYearAppreciatedValue - amt;
    const totalBenefit = fiveYearCumRental + capitalAppreciationGain;

    const formatCurrency = (val: number) => {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(val);
    };

    // Brand style guidelines: Elegant charcoal and gold aesthetics
    doc.setFillColor(15, 15, 17); // Deep Charcoal header box
    doc.rect(0, 0, 210, 38, 'F');

    // Branding Display Typography
    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('G A U R   B E N T O', 15, 18);
    
    doc.setTextColor(197, 160, 89); // Gold
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Y A M U N A   E X P R E S S W A Y   •   E L I T E   I N V E S T O R   P O R T F O L I O', 15, 26);

    // Decorative graphics
    doc.setFillColor(197, 160, 89);
    doc.rect(175, 12, 20, 2, 'F');
    doc.rect(190, 16, 5, 2, 'F');

    // Body content setup
    doc.setTextColor(30, 30, 30);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('PERSONALIZED SYSTEM SIMULATION PROSPECTUS', 15, 50);

    // Separator Line
    doc.setDrawColor(197, 160, 89);
    doc.setLineWidth(0.5);
    doc.line(15, 54, 195, 54);

    // Participant Details
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(70, 70, 70);
    doc.text('INVESTOR PROFILE', 15, 63);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    
    doc.text(`Lead Name: ${formData.name}`, 15, 70);
    doc.text(`Mail Address: ${formData.email}`, 15, 76);
    doc.text(`Contact: ${formData.phone}`, 15, 82);

    doc.text(`Investment Budget: ${formData.budget}`, 120, 70);
    doc.text(`Target Timeline: ${formData.timeline}`, 120, 76);
    doc.text(`Investor Category: ${formData.nriStatus ? 'NRI / Foreign Allotment' : 'Standard Resident Allotment'}`, 120, 82);

    // Allocation Parameters
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(70, 70, 70);
    doc.text('SIMULATED CAPITAL ALLOCATION', 15, 96);

    // Table BG
    doc.setFillColor(248, 246, 242);
    doc.rect(15, 100, 180, 48, 'F');
    doc.setDrawColor(230, 224, 212);
    doc.rect(15, 100, 180, 48, 'S');

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(110, 110, 110);
    doc.text('Capital Committed Target:', 22, 109);
    doc.text('Passive Income Yield Rate:', 22, 117);
    doc.text('Simulated Appreciation CAGR:', 22, 125);
    doc.text('Portfolio Appraisal Horizon:', 22, 133);

    doc.setFont('Helvetica', 'bold');
    doc.setTextColor(30, 30, 30);
    doc.text(formatCurrency(amt), 90, 109);
    doc.text(`${rate.toFixed(1)}% per annum`, 90, 117);
    doc.text(`${appreciationRate.toFixed(1)}% per annum`, 90, 125);
    doc.text('5 Years Maturation', 90, 133);

    // Returns section
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(70, 70, 70);
    doc.text('PROJECTED 5-YEAR HARVEST METRICS', 15, 160);

    // Custom bento cards inside PDF
    doc.setFillColor(15, 15, 17); // charcoal box
    doc.rect(15, 165, 86, 32, 'F');
    doc.setTextColor(197, 160, 89);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(formatCurrency(monthlyCashFlow), 20, 178);
    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('ESTIMATED PASSIVE MONTHLY CASHFLOW', 20, 186);

    doc.setFillColor(242, 237, 227); // soft gold accent
    doc.rect(109, 165, 86, 32, 'F');
    doc.setTextColor(30, 30, 30);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(formatCurrency(fiveYearCumRental), 114, 178);
    doc.setTextColor(100, 100, 100);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('CUMULATIVE PASSIVE 5-YEAR CASHFLOW', 114, 186);

    doc.setFillColor(248, 246, 242);
    doc.rect(15, 203, 86, 30, 'F');
    doc.setDrawColor(230, 224, 212);
    doc.rect(15, 203, 86, 30, 'S');
    doc.setTextColor(30, 30, 30);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(formatCurrency(capitalAppreciationGain), 20, 215);
    doc.setTextColor(120, 120, 120);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('ESTIMATED CAPITAL GAIN (5Y)', 20, 223);

    doc.setFillColor(248, 246, 242);
    doc.rect(109, 203, 86, 30, 'F');
    doc.rect(109, 203, 86, 30, 'S');
    doc.setTextColor(30, 30, 30);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(formatCurrency(totalBenefit), 114, 215);
    doc.setTextColor(120, 120, 120);
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('TOTAL FINANCIAL APPRAISAL VALUE', 114, 223);

    // Safeguard Disclaimer
    doc.setFont('Helvetica', 'italic');
    doc.setFontSize(7.5);
    doc.setTextColor(130, 130, 130);
    doc.text('Disclaimer: This is a simulated high-fidelity investment prospectus customized natively to your entry coordinates. All rental rates, growth curves, and final appraisals represent projections. Final commitments are governed exclusively by UP-RERA registered land registry, Developer escrow terms, and construction-linked parameters.', 15, 250, { maxWidth: 180 });

    // VIP Safety check line
    doc.setDrawColor(197, 160, 89);
    doc.setLineWidth(0.3);
    doc.line(15, 268, 195, 268);
    
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(197, 160, 89);
    doc.text('VIP ACCREDITED INVESTMENT CLEARANCE', 15, 275);
    doc.setTextColor(120, 120, 120);
    doc.setFont('Helvetica', 'normal');
    doc.text(`ALLOTMENT CLASSIFICATION: ${formData.nriStatus ? 'NRI PREFERRED SECURE' : 'DOMESTIC STANDARD'}`, 15, 280);
    
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(150, 150, 150);
    doc.text('VALID FOR REGISTRATION PRIORITY: 48 HOURS', 135, 275);
    doc.text(`STAMP SEQUENCE: BENTO-${Math.floor(Date.now() / 1000)}`, 135, 280);

    doc.save(`${formData.name.replace(/\s+/g, '_')}_Gaur_Bento_ROI_Prospectus.pdf`);
  };

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrorMessage('');
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  // Step 1 validation
  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMessage('Full name is required.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('A valid email address is required.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      setErrorMessage('A valid phone number with country/area code is required.');
      return;
    }
    setStep(2);
  };

  // Step 2 Submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Customize remarks if prospectusParams exist
    let calculatedRemarks = 'Pre-launch portal lead';
    if (prospectusParams) {
      const formattedAmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(prospectusParams.investmentAmt);
      calculatedRemarks = `Personalized Prospectus Allocation Simulation: Budget ${formattedAmt}, Target Yield Rate: ${prospectusParams.yieldRate}% p.a.`;
    }

    const payload = {
      ...formData,
      remarks: calculatedRemarks
    };

    // Save lead to persistent storage (localStorage fallback seamlessly)
    const newLead = await saveLeadLocal(payload);

    // Trigger backend automated follow-up via secure server-side proxy
    try {
      await fetch('/api/send-followup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newLead)
      });
      console.log('Secure server proxy successfully dispatched automated lead follow-up.');
    } catch (apiErr) {
      console.warn('Backend proxy follow-up dispatch failed. Verification logged.', apiErr);
    }

    // Update parent states if needed
    if (onLeadSubmitted) {
      onLeadSubmitted();
    }

    setStep(3); // show success and downloads
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/80 backdrop-blur-md"
      id="lead-modal-backdrop"
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-charcoal-900 border border-gold-900/30 text-white w-full max-w-lg p-6 md:p-8 relative shadow-2xl overflow-hidden"
        id="lead-modal-box"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-charcoal-400 hover:text-white p-1 cursor-pointer transition-colors"
          id="close-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Ambient background gold gradient inside modal panel */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 blur-[40px] pointer-events-none rounded-full" />

        {/* Header indicator */}
        <div className="text-left mb-6">
          <span className="text-[10px] font-mono tracking-widest text-gold-500 uppercase font-semibold">
            SECURE INVESTOR ALLOTMENT • STEP {step} OF 3
          </span>
          <h3 className="font-serif text-2xl md:text-3.5xl text-white tracking-tight mt-1">
            {step === 1 && "Exclusive Allotment Access"}
            {step === 2 && "Configure Allocation Profile"}
            {step === 3 && "Investor Clearance Granted"}
          </h3>
          <p className="text-charcoal-350 text-xs mt-1">
            {step === 1 && "Complete the registration to unlock pricing indices, private brochures, and local market study reports."}
            {step === 2 && "Input your preference limits to customize the ROI prospectus package."}
            {step === 3 && "Your secure allotment tokens are active. Download files immediately."}
          </p>
        </div>

        {errorMessage && (
          <div className="bg-red-950/50 border border-red-500/30 text-red-300 text-xs p-3 mb-4 rounded flex items-center">
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Step 1: Core credentials */}
        {step === 1 && (
          <form onSubmit={handleNextStep} className="space-y-4 text-left" id="step-1-form">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-charcoal-350 mb-1.5 font-semibold">
                FULL NAME
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-charcoal-450">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-charcoal-950 border border-gold-900/15 focus:border-gold-500 text-sm py-3 pl-11 pr-4 text-white outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-charcoal-350 mb-1.5 font-semibold">
                BUSINESS EMAIL ADDRESS
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-charcoal-450">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-charcoal-950 border border-gold-900/15 focus:border-gold-500 text-sm py-3 pl-11 pr-4 text-white outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-charcoal-350 mb-1.5 font-semibold">
                TELEPHONE NUMBER
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-charcoal-450">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-charcoal-950 border border-gold-900/15 focus:border-gold-500 text-sm py-3 pl-11 pr-4 text-white outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center text-[10px] text-charcoal-450 border-t border-gold-900/10">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-500" /> Secure SSL Encryption
              </span>
              <span>100% GDPR & RERA compliant</span>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-charcoal-900 font-sans text-xs tracking-widest font-bold uppercase transition-all duration-300 flex items-center justify-center space-x-2 transform hover:-translate-y-0.5 cursor-pointer mt-6"
            >
              <span>CONFIGURE ALLOTMENT PREFERENCE</span>
              <ArrowRight className="w-4 h-4 text-charcoal-900" />
            </button>
          </form>
        )}

        {/* Step 2: Investor preference limits */}
        {step === 2 && (
          <form onSubmit={handleFormSubmit} className="space-y-4 text-left" id="step-2-form">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-charcoal-350 mb-1.5 font-semibold">
                  INVESTMENT BUDGET
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full bg-charcoal-950 border border-gold-900/15 focus:border-gold-500 text-xs py-3.5 px-4 text-white outline-none transition-colors"
                >
                  <option value="₹75L - ₹90L">₹75L — ₹90L</option>
                  <option value="₹90L - ₹1.2Cr">₹90L — ₹1.2Cr</option>
                  <option value="₹1.2Cr+">₹1.2Cr — Above</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-charcoal-350 mb-1.5 font-semibold">
                  ALLOCATION TIMELINE
                </label>
                <select
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleInputChange}
                  className="w-full bg-charcoal-950 border border-gold-900/15 focus:border-gold-500 text-xs py-3.5 px-4 text-white outline-none transition-colors"
                >
                  <option value="Immediate (0-3 Months)">Immediate (0-3 Months)</option>
                  <option value="Short Term (3-6 Months)">Short Term (3-6 Months)</option>
                  <option value="Checking Options">Exploratory / Planning</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-charcoal-350 mb-1.5 font-semibold">
                PRIMARY USAGE PROFILE
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, purpose: 'investment' }))}
                  className={`py-3.5 text-xs tracking-wider transition-all duration-300 font-medium cursor-pointer ${
                    formData.purpose === 'investment'
                      ? 'bg-gold-500 text-charcoal-900 border border-gold-500 font-bold'
                      : 'bg-charcoal-950 hover:bg-white/5 border border-gold-900/15 text-charcoal-270'
                  }`}
                >
                  INVESTMENT VALUE
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, purpose: 'self_use' }))}
                  className={`py-3.5 text-xs tracking-wider transition-all duration-300 font-medium cursor-pointer ${
                    formData.purpose === 'self_use'
                      ? 'bg-gold-500 text-charcoal-900 border border-gold-500 font-bold'
                      : 'bg-charcoal-950 hover:bg-white/5 border border-gold-900/15 text-charcoal-270'
                  }`}
                >
                  SELF SUITE USE
                </button>
              </div>
            </div>

            {/* NRI designation check */}
            <div className="flex items-center space-x-3 bg-charcoal-950 p-4 border border-gold-900/10 mt-2">
              <input
                type="checkbox"
                id="nriStatus"
                name="nriStatus"
                checked={formData.nriStatus}
                onChange={handleCheckboxChange}
                className="w-4 h-4 text-gold-500 border-gold-900 bg-charcoal-950 rounded focus:ring-gold-500 cursor-pointer"
              />
              <label htmlFor="nriStatus" className="text-xs text-charcoal-250 cursor-pointer select-none">
                Yes, I possess <span className="text-gold-400 font-semibold uppercase">NRI / Foreign Investor Status</span>
              </label>
            </div>

            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-4 border border-charcoal-700 hover:border-gold-500/50 text-charcoal-300 text-xs tracking-widest font-bold uppercase transition-all"
              >
                BACK
              </button>
              <button
                type="submit"
                className="px-8 py-4 bg-gold-500 hover:bg-gold-400 text-charcoal-900 font-sans text-xs tracking-widest font-bold uppercase transition-all duration-300"
              >
                SUBMIT & ACCESS DECK
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Success and download assets */}
        {step === 3 && (
          <div className="space-y-6 pt-2 text-center" id="step-3-success-workspace">
            <div className="flex justify-center flex-col items-center">
              <div className="bg-gold-500/10 p-4 rounded-full border border-gold-500/20 mb-4 animate-bounce">
                <CheckCircle className="w-12 h-12 text-gold-500" />
              </div>
              <h4 className="text-xl font-serif text-white tracking-tight">Investor Documents Unlocked</h4>
              <p className="text-xs text-charcoal-300 mt-2 max-w-sm">
                Registration successful. Your secure VIP investor files are certified and ready for instant transfer.
              </p>
            </div>

            {/* Premium Gated Assets */}
            <div className="space-y-3 pt-2 font-sans font-medium text-left">
              
              {prospectusParams && (
                <button
                  type="button"
                  onClick={generateCustomPdf}
                  className="w-full flex justify-between items-center bg-gold-950/40 p-4 border border-gold-500/50 hover:border-gold-400 hover:bg-gold-950/60 transition-all text-left group cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-gold-500 block uppercase font-black">YOUR INDIVIDUAL SIMULATING DECK</span>
                    <span className="text-xs text-white font-extrabold">
                      Personalized_ROI_Prospectus_{formData.name.replace(/\s+/g, '_')}.pdf
                    </span>
                  </div>
                  <div className="bg-gold-500 p-2 text-charcoal-900 group-hover:bg-gold-400">
                    <Download className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </button>
              )}

              <a
                href="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&w=1200&q=80"
                download="Gaur_Bento_Investor_Deck.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-between items-center bg-charcoal-950 p-4 border border-gold-500/20 hover:border-gold-550 transition-all text-left"
              >
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-gold-500 block uppercase font-semibold">PREMIUM ASSET 1</span>
                  <span className="text-xs text-white font-medium">Gaur Bento Complete Digital Catalog.pdf</span>
                </div>
                <div className="bg-gold-500 p-2 text-charcoal-900 hover:bg-gold-400 cursor-pointer">
                  <Download className="w-4 h-4" />
                </div>
              </a>

              <a
                href="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
                download="Jewar_Airport_Appreciation_Study.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-between items-center bg-charcoal-950 p-4 border border-gold-500/20 hover:border-gold-550 transition-all text-left"
              >
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-gold-500 block uppercase font-semibold">MARKET RESEARCH</span>
                  <span className="text-xs text-white font-medium">Jewar Airport Regional Impact Report.pdf</span>
                </div>
                <div className="bg-gold-500 p-2 text-charcoal-900 hover:bg-gold-400 cursor-pointer">
                  <Download className="w-4 h-4" />
                </div>
              </a>

            </div>

            {/* VIP Notification */}
            <div className="bg-gold-900/20 border border-gold-500/10 p-3.5 text-xs text-gold-200 text-left">
              An investment officer from <span className="text-gold-400 font-bold uppercase">{PROJECT_DETAILS.developerTitle}</span> has safe-locked your booking priority. Direct details will arrive on WhatsApp within 10 minutes.
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-charcoal-950 hover:bg-white/5 border border-charcoal-800 text-charcoal-350 hover:text-white font-sans text-xs tracking-widest font-bold uppercase transition-all duration-300"
            >
              RETURN TO PLATFORM
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
}
