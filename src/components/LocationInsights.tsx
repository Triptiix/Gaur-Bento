/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, Plane, Trophy, Clapperboard, Compass, 
  Map as MapIcon, Layers, Route, Info, Key, CheckCircle, ArrowRight
} from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin, useMap, useApiIsLoaded } from '@vis.gl/react-google-maps';

// Read API keys securely, trimming accidental whitespace or quote wraps from user entry
const rawApiKey =
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  process.env.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const API_KEY = rawApiKey.trim().replace(/^['"]|['"]$/g, '');

const hasValidKey = Boolean(API_KEY) && 
  API_KEY !== 'YOUR_API_KEY' && 
  API_KEY.startsWith('AIzaSy') && 
  API_KEY.length > 30;

interface LocationLandmark {
  id: string;
  name: string;
  distance: string;
  timeText: string;
  category: string;
  description: string;
  coordinates: { lat: number; lng: number };
  icon: React.ReactNode;
  bgLightHex: string;
  accentColor: string;
}

const LANDMARKS: LocationLandmark[] = [
  {
    id: 'gaur-bento',
    name: 'Gaur Bento Residence',
    distance: '0 km',
    timeText: 'Immediate Entrance',
    category: 'Your Investment',
    description: 'The iconic 40-storey residential bento monument in Sector 19.',
    coordinates: { lat: 28.3752, lng: 77.5358 },
    icon: <Compass className="w-5 h-5 text-gold-400" />,
    bgLightHex: '#1c1917',
    accentColor: 'text-gold-400 border-gold-500/30'
  },
  {
    id: 'jewar-airport',
    name: 'Noida International Airport',
    distance: '23 km',
    timeText: '15 mins drive',
    category: 'Global Transit',
    description: 'Upcoming multi-runway international aviation gateway bringing massive capital inflows.',
    coordinates: { lat: 28.1492, lng: 77.5684 },
    icon: <Plane className="w-5 h-5 text-cyan-400" />,
    bgLightHex: '#0e1e25',
    accentColor: 'text-cyan-400 border-cyan-500/20'
  },
  {
    id: 'buddh-circuit',
    name: 'Buddh F1 International Circuit',
    distance: '1.2 km',
    timeText: 'Directly Opposite',
    category: 'Sports & Entertainment',
    description: 'India’s only Formula 1 grade racing landmark. Hosts premium corporate summits.',
    coordinates: { lat: 28.3512, lng: 77.5401 },
    icon: <Trophy className="w-5 h-5 text-emerald-400" />,
    bgLightHex: '#061c14',
    accentColor: 'text-emerald-400 border-emerald-500/20'
  },
  {
    id: 'film-city',
    name: 'Upcoming Film City Node',
    distance: '3.5 km',
    timeText: '5 mins drive',
    category: 'Media & Business Hub',
    description: 'A 1,000-acre cinematic industrial park and corporate media complex creating huge rental opportunities.',
    coordinates: { lat: 28.3885, lng: 77.5452 },
    icon: <Clapperboard className="w-5 h-5 text-purple-400" />,
    bgLightHex: '#1c1524',
    accentColor: 'text-purple-400 border-purple-500/20'
  }
];

// Super luxury bespoke Night Mode styling matching the charcoal & gold aesthetic
const GOLD_BLACK_MAP_STYLE = [
  { "elementType": "geometry", "stylers": [{ "color": "#09090b" }] }, // Rich obsidian black foundation
  { "elementType": "labels.text.stroke", "stylers": [{ "color": "#09090b" }, { "weight": 2 }] },
  { "elementType": "labels.text.fill", "stylers": [{ "color": "#a1a1aa" }] }, // Muted warm grey for contrast
  { "featureType": "administrative.country", "elementType": "geometry.stroke", "stylers": [{ "color": "#52525b" }] },
  { "featureType": "administrative.locality", "elementType": "labels.text.fill", "stylers": [{ "color": "#dfa04e" }] }, // Golden labels
  { "featureType": "landscape", "elementType": "geometry", "stylers": [{ "color": "#121214" }] }, // Dark slate-charcoal ground
  { "featureType": "landscape.man_made", "elementType": "geometry", "stylers": [{ "color": "#1b1b1f" }] },
  { "featureType": "poi", "elementType": "geometry", "stylers": [{ "color": "#161619" }] },
  { "featureType": "poi", "elementType": "labels.text.fill", "stylers": [{ "color": "#c4a265" }] }, // Rich deep gold accents
  { "featureType": "poi.park", "elementType": "geometry", "stylers": [{ "color": "#0d110f" }] }, // Dark luxurious jade/olive tones
  { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#222227" }] }, // Deep charcoal road surface
  { "featureType": "road", "elementType": "labels.text.fill", "stylers": [{ "color": "#71717a" }] },
  { "featureType": "road.highway", "elementType": "geometry", "stylers": [{ "color": "#c4a265" }, { "weight": 1.2 }] }, // Elegant gold expressway vectors
  { "featureType": "road.highway", "elementType": "geometry.stroke", "stylers": [{ "color": "#8c6a30" }, { "weight": 0.4 }] }, // Sleek dark-gold outline
  { "featureType": "road.highway", "elementType": "labels.text.fill", "stylers": [{ "color": "#f4f4f5" }] },
  { "featureType": "transit", "elementType": "geometry", "stylers": [{ "color": "#18181b" }] }, // Dark carbon transit lines
  { "featureType": "transit.station", "elementType": "labels.text.fill", "stylers": [{ "color": "#c4a265" }] },
  { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#0c0e12" }] } // Deep ink-black water channels with a hint of gold-toned shadow
];

// Helper to render luxury bespoke custom marker badges on the high-end map
function renderLuxuryMarker(landmark: LocationLandmark, isTarget: boolean) {
  const containerClasses = `relative flex items-center justify-center transition-all duration-300 select-none cursor-pointer ${
    isTarget ? 'scale-110 z-50' : 'scale-95 opacity-80 hover:opacity-100 z-10'
  }`;

  if (landmark.id === 'gaur-bento') {
    return (
      <div className={containerClasses}>
        {isTarget && (
          <>
            <div className="absolute -inset-4 rounded-full border border-gold-500/25 animate-ping duration-1000" />
            <div className="absolute -inset-2.5 rounded-full border border-gold-400/35 animate-pulse" />
          </>
        )}
        <div className={`w-11 h-11 bg-charcoal-950 border-2 rounded-xs rotate-45 flex items-center justify-center shadow-lg transition-all duration-300 ${
          isTarget ? 'border-gold-500 shadow-[0_0_20px_rgba(196,162,101,0.45)]' : 'border-gold-800/40'
        }`}>
          <div className="-rotate-45 flex items-center justify-center">
            <Compass className="w-5 h-5 text-gold-400 animate-[spin_12s_linear_infinite]" />
          </div>
        </div>
      </div>
    );
  }

  if (landmark.id === 'jewar-airport') {
    return (
      <div className={containerClasses}>
        {isTarget && (
          <>
            <div className="absolute -inset-4 rounded-full border border-cyan-500/20 animate-ping" />
            <div className="absolute -inset-2 border border-cyan-400/30 rounded-full animate-pulse" />
          </>
        )}
        <div className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shadow-lg transition-all duration-300 ${
          isTarget 
            ? 'bg-gradient-to-tr from-charcoal-950 to-cyan-950/20 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.25)]' 
            : 'bg-charcoal-950 border-cyan-700/40 text-cyan-400/80'
        }`}>
          <div className="relative">
            <Plane className="w-5 h-5 text-cyan-400 transform -rotate-45" />
            <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-gold-400 rounded-full animate-ping" />
          </div>
        </div>
      </div>
    );
  }

  if (landmark.id === 'buddh-circuit') {
    return (
      <div className={containerClasses}>
        {isTarget && (
          <>
            <div className="absolute -inset-4 rounded-full border border-dashed border-emerald-500/20 animate-[spin_16s_linear_infinite]" />
            <div className="absolute -inset-2 border border-emerald-400/30 rounded-full animate-pulse" />
          </>
        )}
        <div className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shadow-lg transition-all duration-300 ${
          isTarget 
            ? 'bg-gradient-to-tr from-charcoal-950 to-emerald-950/25 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.25)]' 
            : 'bg-charcoal-950 border-emerald-700/40 text-emerald-400/80'
        }`}>
          <Trophy className="w-5 h-5 text-emerald-400" />
        </div>
      </div>
    );
  }

  if (landmark.id === 'film-city') {
    return (
      <div className={containerClasses}>
        {isTarget && (
          <>
            <div className="absolute -inset-4 rounded-md border border-purple-500/20 animate-pulse" />
            <div className="absolute -inset-2 border border-purple-400/30 rounded-xs animate-pulse" />
          </>
        )}
        <div className={`w-11 h-11 rounded-xs border-2 flex items-center justify-center shadow-lg transition-all duration-300 ${
          isTarget 
            ? 'bg-gradient-to-tr from-charcoal-950 to-purple-950/25 border-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.25)]' 
            : 'bg-charcoal-950 border-purple-700/40 text-purple-400/80'
        }`}>
          <Clapperboard className="w-5 h-5 text-purple-400" />
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      <div className={`p-2 bg-charcoal-950 rounded-sm border shadow-lg flex items-center justify-center transition-all ${
        isTarget ? 'border-gold-500 scale-110 shadow-[0_0_12px_rgba(196,162,101,0.35)]' : 'border-white/10'
      }`} style={{ width: '38px', height: '38px' }}>
        {landmark.icon}
      </div>
    </div>
  );
}

// Helper component to facilitate buttery-smooth panned transitions instead of hard camera snaps
interface MapHandlerProps {
  center: { lat: number; lng: number };
  zoom: number;
}

function MapHandler({ center, zoom }: MapHandlerProps) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    
    // Perform elegant panned transition directly on the Google Map engine
    map.panTo(center);
    
    // Avoid resetting zoom instantly unless it differs from current
    const currentZoom = map.getZoom();
    if (currentZoom !== zoom) {
      map.setZoom(zoom);
    }
  }, [map, center, zoom]);

  return null;
}

// Helper component to display a smooth, premium loading spinner when Google Maps API load is pending
function MapContainer({ children }: { children: React.ReactNode }) {
  const isLoaded = useApiIsLoaded();

  if (!isLoaded) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal-900/95 z-30 font-sans">
        <div className="relative flex items-center justify-center">
          <div className="w-12 h-12 border-2 border-gold-500/10 border-t-gold-500 rounded-full animate-spin" />
          <MapIcon className="w-4 h-4 text-gold-500 absolute" />
        </div>
        <span className="text-[10px] font-mono text-gold-400 tracking-[0.2em] mt-4 uppercase animate-pulse">
          Initializing Map Assets...
        </span>
      </div>
    );
  }

  return <>{children}</>;
}

export default function LocationInsights() {
  const [selectedLandmark, setSelectedLandmark] = useState<LocationLandmark>(LANDMARKS[0]);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');

  return (
    <section 
      id="location-insights-section" 
      className="py-24 px-6 md:px-12 bg-charcoal-950 border-t border-gold-900/10 text-left relative overflow-hidden"
    >
      {/* Background design grids */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(196,162,101,0.04),transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono tracking-[0.3em] text-gold-500 font-bold uppercase mb-2 block">
              Yamuna Expressway Node
            </span>
            <h2 className="font-serif text-3xl sm:text-4.5xl text-white font-medium tracking-tight mb-4">
              Infrastructure Proximity & <br />
              <span className="text-gold-400 italic">Location Intelligence</span>
            </h2>
            <p className="text-sm font-sans text-charcoal-250 leading-relaxed max-w-xl">
              Strategically positioned on the center meridian of the Yamuna Expressway corridor. Explore real-time driving coordinates and landmark vectors below.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-charcoal-900 border border-gold-900/20 p-1 flex rounded-sm">
              <button 
                onClick={() => setMapType('roadmap')}
                className={`px-3.5 py-1.5 text-[10px] font-mono uppercase font-semibold transition-all duration-300 rounded-xs flex items-center gap-1.5 ${mapType === 'roadmap' ? 'bg-gold-500 text-charcoal-900' : 'text-charcoal-400 hover:text-white'}`}
              >
                <MapIcon className="w-3 h-3" /> Map Vector
              </button>
              <button 
                onClick={() => setMapType('satellite')}
                className={`px-3.5 py-1.5 text-[10px] font-mono uppercase font-semibold transition-all duration-300 rounded-xs flex items-center gap-1.5 ${mapType === 'satellite' ? 'bg-gold-500 text-charcoal-900' : 'text-charcoal-400 hover:text-white'}`}
              >
                <Layers className="w-3 h-3" /> Satellite Space
              </button>
            </div>
          </div>
        </div>

        {/* Master Location Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT SECTION: Interactive Proximity Feed */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-[9px] font-mono uppercase tracking-widest text-charcoal-450 font-bold mb-2">
                Prime Connecting Hubs
              </div>
              
              <div className="flex flex-col space-y-3">
                {LANDMARKS.map((landmark) => {
                  const isActive = selectedLandmark.id === landmark.id;
                  return (
                    <button
                      key={landmark.id}
                      onClick={() => setSelectedLandmark(landmark)}
                      className={`w-full text-left p-4 rounded-sm border transition-all duration-300 flex items-start gap-4 relative group cursor-pointer ${
                        isActive 
                          ? 'bg-charcoal-900 border-gold-500/40 shadow-lg shadow-charcoal-950/50' 
                          : 'bg-charcoal-900/30 border-white/5 hover:border-gold-500/10 hover:bg-charcoal-900/10'
                      }`}
                    >
                      {/* Active glow indicator */}
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-gold-400 rounded-l-sm" />
                      )}
                      
                      {/* Circular icon container */}
                      <div className={`p-2.5 rounded-sm bg-charcoal-950 border flex-shrink-0 transition-colors ${
                        isActive ? landmark.accentColor : 'border-white/5 text-charcoal-400 group-hover:text-white'
                      }`}>
                        {landmark.icon}
                      </div>

                      {/* Info details */}
                      <div className="flex-grow select-none">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-[9px] font-mono tracking-wider text-gold-500 font-bold uppercase">
                            {landmark.category}
                          </span>
                          <span className="text-[10px] font-mono text-white/70 px-2 py-0.5 bg-white/5 rounded-xs">
                            {landmark.distance}
                          </span>
                        </div>
                        <h4 className="text-sm font-serif font-bold text-white tracking-tight">
                          {landmark.name}
                        </h4>
                        <p className="text-xs text-charcoal-350 leading-relaxed font-sans mt-1.5">
                          {landmark.description}
                        </p>
                        
                        <div className="mt-3 flex items-center text-[10px] font-mono text-gold-400/80 gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                          <Route className="w-3.5 h-3.5" />
                          <span>Transit time: {landmark.timeText}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick stats panel */}
            <div className="p-4 bg-charcoal-900/40 border border-gold-900/15 rounded-sm flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono text-charcoal-350 tracking-wider">
                  Expressway Speed Cap: <strong className="text-white font-bold ml-1">120 KM/H</strong>
                </span>
              </div>
              <span className="text-[10px] font-mono text-gold-500 font-bold">100% Traffic Free</span>
            </div>
          </div>

          {/* RIGHT SECTION: Styled Live Google Map / Vector Fallback */}
          <div className="lg:col-span-7 rounded-sm border border-gold-900/20 bg-charcoal-950 overflow-hidden relative min-h-[460px] lg:min-h-full flex flex-col shadow-2xl">
            {hasValidKey ? (
              // LIVE STYLED GOOGLE MAPS BLOCK
              <div className="w-full h-full flex-grow relative" style={{ minHeight: '460px' }}>
                <APIProvider apiKey={API_KEY} version="weekly">
                  <MapContainer>
                    <Map
                      defaultCenter={LANDMARKS[0].coordinates}
                      defaultZoom={13}
                      mapId="GAUR_MAP_LIVEDEP"
                      mapTypeId={mapType}
                      gestureHandling="cooperative"
                      {...({
                        options: {
                          disableDefaultUI: false,
                          styles: GOLD_BLACK_MAP_STYLE,
                          zoomControl: true,
                          streetViewControl: false,
                          mapTypeControl: false,
                          fullscreenControl: false
                        }
                      } as any)}
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      style={{ width: '100%', height: '100%' }}
                    >
                      {/* Seamless panning coordinator */}
                      <MapHandler 
                        center={selectedLandmark.coordinates} 
                        zoom={selectedLandmark.id === 'jewar-airport' ? 10 : 13} 
                      />
                      {LANDMARKS.map((landmark) => {
                        const isTarget = selectedLandmark.id === landmark.id;
                        return (
                          <AdvancedMarker 
                            key={landmark.id} 
                            position={landmark.coordinates}
                            title={landmark.name}
                          >
                            {renderLuxuryMarker(landmark, isTarget)}
                          </AdvancedMarker>
                        );
                      })}
                    </Map>
                  </MapContainer>
                </APIProvider>
              </div>
            ) : (
              // SUPER POLISHED VECTOR CORRIDOR MAP SCHEMATIC (Elegant architectural fallback)
              <div className="w-full h-full flex-grow flex flex-col justify-between p-6 relative bg-charcoal-950">
                {/* Simulated Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
                <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,transparent_20%,#09090b)" />

                {/* Vector Layout Container */}
                <div className="relative z-10 w-full flex-grow flex flex-col justify-center items-center py-10">
                  {/* Styled expressway line */}
                  <div className="absolute w-[80%] h-[1.5px] bg-gradient-to-r from-cyan-500/20 via-gold-500/80 to-purple-500/20" />
                  <div className="absolute w-[80%] h-[12px] border-y border-dashed border-white/5 flex items-center justify-center pointer-events-none">
                    <span className="text-[6px] font-mono text-white/15 uppercase tracking-[0.4em]">Yamuna Expressway High-Speed Corridor</span>
                  </div>

                  {/* Interactive Nodes Array */}
                  <div className="w-full max-w-lg flex justify-between items-center relative z-20 px-8">
                    {LANDMARKS.map((landmark) => {
                      const isSelected = selectedLandmark.id === landmark.id;
                      return (
                        <div 
                          key={landmark.id} 
                          onClick={() => setSelectedLandmark(landmark)}
                          className="flex flex-col items-center cursor-pointer group"
                        >
                          {/* Custom styled luxury marker mirroring the map marker aesthetic */}
                          <div className="transform transition-transform duration-300 hover:scale-105">
                            {renderLuxuryMarker(landmark, isSelected)}
                          </div>
                          
                          {/* Name Indicator */}
                          <span className={`text-[9px] font-mono mt-2.5 transition-colors tracking-tight text-center max-w-[80px] ${
                            isSelected ? 'text-gold-400 font-bold' : 'text-charcoal-400 group-hover:text-white'
                          }`}>
                            {landmark.name.split(' ').slice(-2).join(' ')}
                          </span>
                          
                          {/* Selected marker spotlight projection line with hardware-accelerated fluid slide motion */}
                          {isSelected && (
                            <motion.div 
                              layoutId="fallback-spotlight-line"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 14 }}
                              transition={{ type: "spring", stiffness: 350, damping: 28 }}
                              className="w-[1.5px] bg-gradient-to-b from-gold-500 to-transparent mt-1" 
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Highlight box detailing current selected node coordinates and values */}
                  <div className="mt-8 max-w-sm w-full min-h-[140px] relative">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedLandmark.id}
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 bg-charcoal-900/95 border border-gold-900/25 p-4 rounded-sm text-center shadow-lg flex flex-col justify-center"
                      >
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 bg-charcoal-950 border border-gold-950 text-[7px] font-mono text-gold-500 uppercase tracking-widest font-black whitespace-nowrap">
                          Live Coordinate Coordinates
                        </div>
                        
                        <h5 className="font-serif font-bold text-white text-sm mb-1">
                          {selectedLandmark.name}
                        </h5>
                        
                        <div className="flex items-center justify-center gap-4 text-[9px] font-mono text-charcoal-450 mt-1">
                          <span>Lat: {selectedLandmark.coordinates.lat}° N</span>
                          <span>Lng: {selectedLandmark.coordinates.lng}° E</span>
                        </div>

                        <p className="text-xs text-charcoal-300 mt-2 leading-relaxed">
                          {selectedLandmark.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Instruction Banner - Triggered by Rule 1_C in the GMP SKILL.md */}
                <div className="relative z-10 bg-charcoal-900 border-t border-gold-900/35 p-4 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Key className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div className="text-left font-sans">
                      <h6 className="text-[11px] font-bold text-white tracking-wide">
                        Live Satellite Map View Available
                      </h6>
                      <p className="text-[10px] text-charcoal-350 leading-relaxed mt-0.5 max-w-md">
                        To enable satellite routing & high-fidelity live Google Map vectors, add your <code>GOOGLE_MAPS_PLATFORM_KEY</code> in the <strong>AI Studio Secrets</strong> manager.
                      </p>
                    </div>
                  </div>
                  
                  <a 
                    href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-shrink-0 px-3.5 py-1.5 bg-gold-500 hover:bg-gold-600 font-mono text-[9px] text-charcoal-950 font-bold uppercase tracking-wider flex items-center gap-1 transition-all"
                  >
                    Get Key <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
