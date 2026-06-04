/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FloorPlan } from './types';

export const PROJECT_DETAILS = {
  name: "Gaur Bento",
  codename: "Bento, Gaur Yamuna City",
  tagline: "The Tallest Luxury Landmark on Yamuna Expressway",
  headline: "Fully-furnished investor-grade studios starting at ₹77L*",
  subHeadline: "15 mins from Noida Intl. Airport. Opposite F1 Buddh Circuit. High rental yield asset for immediate capital preservation.",
  reraNumber: "UPRERAPRJ674297",
  yeidaId: "YEIDA-Sector19-Bento-Approved",
  clubhouseSize: "45,000 SQ. FT.",
  totalStoreys: 40,
  startingPrice: "₹77 Lakhs",
  contactPhone: "+91 99999 88888",
  contactWhatsApp: "+919999988888",
  address: "Sector 19, Gaur Yamuna City, Yamuna Expressway, Greater Noida, UP",
  developerTitle: "Gaur Group",
  developerLegacy: "31+ Years of Innovation & Execution Excellence"
};

export const TRUST_PARTNERS = [
  { name: "Gaur Group", role: "Master Developer", description: "31+ Years of Trusted Real Estate Delivery" },
  { name: "RERA Compliant", role: "Regulatory Agency", val: PROJECT_DETAILS.reraNumber, description: "100% legal backing & transparency" },
  { name: "YEIDA", role: "Development Authority", description: "Direct infrastructure approval on Expressway" },
  { name: "Noida Intl. Airport Partner", role: "Connectivity Catalyst", description: "Direct service link to Yamuna Expressway corridor" }
];

export const BENTO_GRID_ITEMS = [
  {
    id: "airport",
    title: "15 MINS",
    highlightText: "TO NOIDA INTL. AIRPORT",
    description: "Taking connectivity to new heights.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    icon: "Plane"
  },
  {
    id: "f1",
    title: "OPPOSITE",
    highlightText: "BUDDH INTERNATIONAL CIRCUIT",
    description: "Feel the thrill of world-class racing.",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
    icon: "Trophy"
  },
  {
    id: "clubhouse",
    title: "45,000 SQ. FT.",
    highlightText: "LUXURY CLUBHOUSE",
    description: "Indulge in a lifestyle that inspires every day.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    icon: "Crown"
  },
  {
    id: "film-city",
    title: "FILM CITY",
    highlightText: "PROXIMITY",
    description: "Close to creativity. Closer to opportunity.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    icon: "Clapperboard"
  }
];

export const FLOOR_PLANS: FloorPlan[] = [
  {
    id: "studio-type-a",
    name: "Studio Type A",
    areaSqFt: 675,
    startingPrice: "₹77,000,000",
    bedrooms: "1 (Studio)",
    bathrooms: "1 Deluxe",
    estimatedYield: "6.2%",
    blueprintUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    specifications: [
      "Premium luxury furniture and elegant interiors.",
      "Integrated automation for lighting, climate, and security."
    ]
  },
  {
    id: "studio-type-b",
    name: "Studio Type B",
    areaSqFt: 850,
    startingPrice: "₹98,000,000",
    bedrooms: "1 Large Suite",
    bathrooms: "1.5 Deluxe",
    estimatedYield: "6.5%",
    blueprintUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    specifications: [
      "Premium luxury furniture and elegant interiors.",
      "Integrated automation for lighting, climate, and security."
    ]
  },
  {
    id: "penthouse",
    name: "Penthouse",
    areaSqFt: 1250,
    startingPrice: "₹14,500,000",
    bedrooms: "Executive Suite",
    bathrooms: "2 Deluxe",
    estimatedYield: "6.8%",
    blueprintUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    specifications: [
      "Premium luxury furniture and elegant interiors.",
      "Integrated automation for lighting, climate, and security."
    ]
  }
];

export const FAQ_ITEMS = [
  {
    question: "Why is Gaur Bento's location considered highly premium?",
    answer: "Gaur Bento is situated at exit C of Sector 19 on the Yamuna Expressway. This puts it exactly 15 minutes away from the multi-runway Jewar Noida International Airport (operational soon) and directly opposite the Buddh International Circuit (F1 Track). This node is rapidly gentrifying with high-end universities, film cities, and medical device hubs."
  },
  {
    question: "What is the expected rental yield and appreciation for investors?",
    answer: "Due to its vicinity to Noida Airport and corporate hubs, fully-furnished studio apartments in this region are projected to deliver 6.0% - 6.8% annual rental yields. Furthermore, capital values in Gaur Yamuna City have grown by 30% over the last 18 months, with an additional 40% surge projected upon general airport launch."
  },
  {
    question: "What RERA approvals does the project possess?",
    answer: `The project is fully registered under the Uttar Pradesh Real Estate Regulatory Authority (UPRERA) with registration number: ${PROJECT_DETAILS.reraNumber}. All construction progress is periodically reported and legally locked.`
  },
  {
    question: "How are the apartments finished and handed over?",
    answer: "Every bento suite is delivered fully furnished. This includes custom premium modular cabinetry, premium double-bed sets with designer headboards, automated lighting setups, hidden visual screens, central climate control ducts, modular kitchen setups, and built-in premium kitchen hobs."
  },
  {
    question: "What are the payment structures available?",
    answer: "We support highly attractive stage-by-stage construction-linked payment plans (e.g., 20:20:20:20:20 structure) designed to spread out the cash requirement across critical construction milestones, offering outstanding cash-flow elasticity for capital preservation."
  }
];
