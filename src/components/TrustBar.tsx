/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, CheckCircle2, Award, Landmark } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECT_DETAILS, TRUST_PARTNERS } from '../data';

const containerVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
      staggerChildren: 0.15,
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

export default function TrustBar() {
  return (
    <motion.section 
      id="trust-status-bar"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="bg-charcoal-900 border-y border-gold-900/10 py-10 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Subtle gold haze accent */}
      <div className="absolute -left-40 top-0 w-80 h-40 bg-gold-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -right-40 bottom-0 w-80 h-40 bg-gold-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12">
        
        {/* Intro Tag */}
        <motion.div 
          variants={itemVariants}
          className="text-center lg:text-left flex-shrink-0" 
          id="trustbar-intro"
        >
          <span className="text-[10px] uppercase font-mono tracking-widest text-gold-500 block mb-1">
            REGULATORY CREDENTIALS
          </span>
          <h2 className="text-xl font-serif text-white tracking-tight">
            Institutional Quality & Legal Verification
          </h2>
        </motion.div>

        {/* Dynamic partners layout with subtle clean details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl" id="trustbar-entities-grid">
          
          <motion.div 
            variants={itemVariants}
            className="bg-charcoal-950/60 border border-gold-900/10 p-5 flex items-start space-x-4 hover:border-gold-500/20 transition-all duration-300"
          >
            <Award className="w-8 h-8 text-gold-500 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-mono">
                {PROJECT_DETAILS.developerTitle.toUpperCase()}
              </h3>
              <p className="text-sm font-semibold text-charcoal-100 mt-1">31+ Years Legacy</p>
              <p className="text-xs text-charcoal-400 mt-1">North India's premier high-density master builder.</p>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="bg-charcoal-950/60 border border-gold-900/10 p-5 flex items-start space-x-4 hover:border-gold-500/20 transition-all duration-300"
          >
            <CheckCircle2 className="w-8 h-8 text-gold-500 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-mono">
                UP RERA APPROVED
              </h3>
              <p className="text-sm font-semibold text-charcoal-100 mt-1">No. {PROJECT_DETAILS.reraNumber}</p>
              <p className="text-xs text-charcoal-400 mt-1">100% statutory clearance, audited escrow accounts.</p>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="bg-charcoal-950/60 border border-gold-900/10 p-5 flex items-start space-x-4 hover:border-gold-500/20 transition-all duration-300"
          >
            <Landmark className="w-8 h-8 text-gold-500 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-mono">
                YEIDA COOPERATION
              </h3>
              <p className="text-sm font-semibold text-charcoal-100 mt-1">Master Plan Code 19</p>
              <p className="text-xs text-charcoal-400 mt-1">Direct integration with city expressway development limits.</p>
            </div>
          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}
