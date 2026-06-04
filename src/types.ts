/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  budget: string;
  timeline: string;
  purpose: 'investment' | 'self_use' | 'undecided';
  nriStatus: boolean;
  status: 'Inquiry' | 'Contacted' | 'Meeting Scheduled' | 'Negotiation' | 'Closed Sold' | 'Closed Lost';
  remarks: string;
  createdAt: string;
}

export interface InvestmentData {
  amount: number; // in INR or USD
  yieldRate: number; // percentage
  appreciationRate: number; // percentage
  timelineYears: number;
}

export interface FloorPlan {
  id: string;
  name: string;
  areaSqFt: number;
  startingPrice: string;
  bedrooms: string;
  bathrooms: string;
  estimatedYield: string;
  blueprintUrl: string;
  specifications: string[];
}
