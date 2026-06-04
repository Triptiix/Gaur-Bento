/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MessageSquare, ShieldCheck } from 'lucide-react';
import { PROJECT_DETAILS } from '../data';

interface StickyBarProps {
  onOpenInquiryModal: () => void;
}

export default function StickyConversionBar({ onOpenInquiryModal }: StickyBarProps) {
  const phoneUrl = `tel:${PROJECT_DETAILS.contactPhone.replace(/\s+/g, '')}`;
  const whatsappUrl = `https://wa.me/${PROJECT_DETAILS.contactWhatsApp.replace(/[+\s]+/g, '')}?text=Hello,%20I%20am%20interested%20in%2520Gaur%20Bento%20Studio%20Apartments.%20Please%20share%20the%20price%20list.`;

  return (
    <div 
      id="mobile-sticky-quickbar"
      className="md:hidden fixed bottom-0 left-0 w-full z-4xl bg-charcoal-900 border-t border-gold-500/20 shadow-2xl px-4 py-3 grid grid-cols-2 gap-3"
    >
      {/* Phone Button */}
      <a 
        href={phoneUrl}
        className="bg-charcoal-950 text-gold-500 border border-gold-900/30 font-sans text-[11px] uppercase tracking-widest font-bold py-3.5 flex items-center justify-center space-x-2 active:bg-white/5 transition-all"
        id="sticky-phone-btn"
      >
        <Phone className="w-3.5 h-3.5 text-gold-500" />
        <span>CALL EXPERT</span>
      </a>

      {/* Custom Theme WhatsApp Button */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gold-500 text-charcoal-900 font-sans text-[11px] uppercase tracking-widest font-bold py-3.5 flex items-center justify-center space-x-2 active:bg-gold-400 transition-all shadow-md"
        id="sticky-whatsapp-btn"
      >
        <MessageSquare className="w-3.5 h-3.5 text-charcoal-900" />
        <span>WHATSAPP EXPERT</span>
      </a>
    </div>
  );
}
