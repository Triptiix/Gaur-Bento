/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Geometric models for rotating isometric projection
interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Point2D {
  x: number;
  y: number;
  depth: number;
}

interface Cuboid {
  cx: number;
  cy: number;
  cz: number;
  dx: number;
  dy: number;
  dz: number;
  floorsCount: number;
  name: string;
}

// Architectural modules forming the Bento Skyscraper landmark
const BENTO_TOWER_METADATA: Cuboid[] = [
  // Flat luxury base podium
  { cx: 0, cy: -34, cz: 0, dx: 38, dy: 4, dz: 38, floorsCount: 1, name: "Podium Base" },
  // Primary Tall Tower Left Block A (Lower, Mid, High volumes stacked with shifts)
  { cx: -7, cy: -14, cz: -7, dx: 18, dy: 36, dz: 18, floorsCount: 6, name: "Imperial Suite Tower A" },
  { cx: -5, cy: 15, cz: -5, dx: 15, dy: 24, dz: 15, floorsCount: 4, name: "Imperial Suite Tower B" },
  { cx: -4, cy: 37, cz: -4, dx: 12, dy: 20, dz: 12, floorsCount: 3, name: "Penthouse Tier" },
  // Companion Tower Right Block B (Higher-set suspended volumes)
  { cx: 8, cy: -8, cz: 8, dx: 14, dy: 48, dz: 14, floorsCount: 8, name: "Corporate Club Base" },
  { cx: 6, cy: 24, cz: 6, dx: 11, dy: 16, dz: 11, floorsCount: 3, name: "Sky Garden Club" },
  // Decorative modern architectural cantilevered fins & glass peaks
  { cx: -4, cy: 49, cz: -4, dx: 7, dy: 4, dz: 7, floorsCount: 1, name: "Crown Helipad Deck" },
  { cx: 6, cy: 34, cz: 6, dx: 5, dy: 4, dz: 5, floorsCount: 1, name: "Executive Crown Spire" }
];

export default function CurtainReveal() {
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const [angle, setAngle] = useState<number>(0.45); // initial aesthetic tilt rotation
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [shouldRender, setShouldRender] = useState<boolean>(true);
  const [scanningY, setScanningY] = useState<number>(0); // dynamic laser slice height

  // Ticker for progress loading (0% to 100% in 2200ms)
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const duration = 2400; // premium speed to view the animation beautifully
    const startTime = performance.now();
    let rId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      
      // Luxurious easeOutCubic curve for realistic load steps
      const progress = Math.round((1 - Math.pow(1 - ratio, 3)) * 100);
      setLoadingProgress(progress);

      if (ratio < 1) {
        rId = requestAnimationFrame(tick);
      } else {
        // Fully assembled, trigger luxury dissolve sequence
        setIsRevealed(true);
        const unmountTimer = setTimeout(() => {
          setShouldRender(false);
          document.body.style.overflow = '';
        }, 1200); // matching opacity fade transition
        return () => clearTimeout(unmountTimer);
      }
    };

    rId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rId);
      document.body.style.overflow = '';
    };
  }, []);

  // Continuous architectural yaw camera rotation tick
  useEffect(() => {
    let animId: number;
    const rotate = () => {
      setAngle(prev => (prev + 0.007) % (Math.PI * 2));
      // Oscillate scanning laser slice line
      setScanningY(Math.sin(performance.now() * 0.002) * 50 + 50);
      animId = requestAnimationFrame(rotate);
    };
    animId = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(animId);
  }, []);

  if (!shouldRender) return null;

  // Projection engine constants
  const viewSize = 340;
  const centerOfCanvas = viewSize / 2;
  const scaleMultiplier = 2.5; // architectural scaling factor
  
  // Angle values for camera elevation pitch (fixed for perfect structural view)
  const pitchAngle = 0.52; // ~30 degrees pitch for iconic isometric viewpoint
  const cosP = Math.cos(pitchAngle);
  const sinP = Math.sin(pitchAngle);

  // Projection math: 3D coordinates mapped onto 2D viewport
  const project3DTo2D = (p: Point3D): Point2D => {
    // 1. Rotate around Y-axis (Yaw)
    const cosY = Math.cos(angle);
    const sinY = Math.sin(angle);
    const rotatedX = p.x * cosY - p.z * sinY;
    const rotatedZ = p.x * sinY + p.z * cosY;

    // 2. Rotate around X-axis (Pitch / Isometric view tilt)
    const projectedY = p.y * cosP - rotatedZ * sinP;
    const depthIndex = p.y * sinP + rotatedZ * cosP;

    // Center and convert back to screen dimensions
    return {
      x: centerOfCanvas + rotatedX * scaleMultiplier,
      y: centerOfCanvas - 15 - projectedY * scaleMultiplier, // offset Y up slightly
      depth: depthIndex
    };
  };

  // Build architectural wires & geometry based on loading progress fraction
  const rawMinY = -36;
  const rawMaxY = 53;
  const progressPercent = loadingProgress / 100;

  // Check if a point's relative architectural height is "assembled"
  const isAssembled = (p: Point3D): boolean => {
    const relativeHeight = (p.y - rawMinY) / (rawMaxY - rawMinY);
    return relativeHeight <= progressPercent;
  };

  // Helper to safely format paths
  const getWireKey = (cubeIdx: number, part: string, id: number) => {
    return `wire-${cubeIdx}-${part}-${id}`;
  };

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          id="luxury-preloader-sequence"
          initial={{ opacity: 1 }}
          animate={isRevealed ? { opacity: 0, scale: 1.03, filter: 'blur(10px)' } : { opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99999] bg-charcoal-950 flex flex-col items-center justify-center pointer-events-auto select-none overflow-hidden"
        >
          {/* Subtle Ambient Golden Dust behind the holograph */}
          <div className="absolute top-[35%] w-[480px] h-[480px] bg-radial-gradient from-gold-600/8 to-transparent blur-[140px] rounded-full pointer-events-none" />

          {/* Precision Architectural Gridlines to style background */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none" id="blueprint-precision-grid">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gold-500" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative flex flex-col items-center justify-center max-w-xl text-center px-6">
            
            {/* The 3D Rotating Tower Architectural Wireframe Projection Area */}
            <div className="relative w-[340px] h-[340px] flex items-center justify-center mb-4 overflow-visible" id="projection-canvas-container">
              
              {/* Outer Blueprint Circular Compass Dial */}
              <svg className="absolute inset-0 w-full h-full text-gold-500/10 pointer-events-none" viewBox="0 0 340 340">
                <circle cx="170" cy="170" r="162" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 4" />
                <circle cx="170" cy="170" r="140" fill="none" stroke="currentColor" strokeWidth="0.25" />
                {/* Horizontal & vertical axis coordinates lines */}
                <line x1="170" y1="4" x2="170" y2="336" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2 3" />
                <line x1="4" y1="170" x2="336" y2="170" stroke="currentColor" strokeWidth="0.25" strokeDasharray="2 3" />
                
                {/* Dynamic floating degrees marker label */}
                <text 
                  x="180" 
                  y="24" 
                  className="font-mono text-[8px] fill-gold-500/40 tracking-wider uppercase"
                >
                  AZIMUTH: {Math.round((angle * 180) / Math.PI)}°
                </text>
                <text 
                  x="180" 
                  y="324" 
                  className="font-mono text-[8px] fill-gold-500/40 tracking-wider uppercase"
                >
                  SYS STATUS: SCAN_ACTIVE
                </text>
              </svg>

              {/* Dynamic 3D Projection SVG Frame */}
              <svg className="absolute inset-0 w-full h-full overflow-visible z-10" id="architectural-3d-scene">
                <g>
                  {/* Map over bento modules and calculate coordinates */}
                  {BENTO_TOWER_METADATA.map((block, bIdx) => {
                    const hX = block.dx / 2;
                    const hY = block.dy / 2;
                    const hZ = block.dz / 2;

                    // Raw 3D corners of the block
                    const rawPts: Point3D[] = [
                      { x: block.cx - hX, y: block.cy - hY, z: block.cz - hZ }, // 0
                      { x: block.cx + hX, y: block.cy - hY, z: block.cz - hZ }, // 1
                      { x: block.cx + hX, y: block.cy + hY, z: block.cz - hZ }, // 2
                      { x: block.cx - hX, y: block.cy + hY, z: block.cz - hZ }, // 3
                      { x: block.cx - hX, y: block.cy - hY, z: block.cz + hZ }, // 4
                      { x: block.cx + hX, y: block.cy - hY, z: block.cz + hZ }, // 5
                      { x: block.cx + hX, y: block.cy + hY, z: block.cz + hZ }, // 6
                      { x: block.cx - hX, y: block.cy + hY, z: block.cz + hZ }  // 7
                    ];

                    const screenPts = rawPts.map(pt => project3DTo2D(pt));
                    const edgeConnections: [number, number][] = [
                      [0, 1], [1, 5], [5, 4], [4, 0], // Base Ring
                      [3, 2], [2, 6], [6, 7], [7, 3], // Crown Ring
                      [0, 3], [1, 2], [5, 6], [4, 7]  // Vertical pillars
                    ];

                    // Draw floor slices / plates
                    const relativeFloorPlates: Point3D[][] = [];
                    if (block.floorsCount > 0) {
                      const stepY = block.dy / (block.floorsCount + 1);
                      for (let f = 1; f <= block.floorsCount; f++) {
                        const ySlice = block.cy - hY + f * stepY;
                        relativeFloorPlates.push([
                          { x: block.cx - hX, y: ySlice, z: block.cz - hZ },
                          { x: block.cx + hX, y: ySlice, z: block.cz - hZ },
                          { x: block.cx + hX, y: ySlice, z: block.cz + hZ },
                          { x: block.cx - hX, y: ySlice, z: block.cz + hZ }
                        ]);
                      }
                    }

                    return (
                      <g key={`block-${bIdx}`} id={`block-group-${bIdx}`}>
                        {/* 12 Outer Edges - Drawn dynamically if they are assembled */}
                        {edgeConnections.map(([v1, v2], edgeIdx) => {
                          const p1_3d = rawPts[v1];
                          const p2_3d = rawPts[v2];
                          const assembled1 = isAssembled(p1_3d);
                          const assembled2 = isAssembled(p2_3d);

                          // Only render line if at least one node is assembled
                          if (!assembled1 && !assembled2) return null;

                          const start = screenPts[v1];
                          const end = screenPts[v2];

                          return (
                            <line
                              key={getWireKey(bIdx, 'edge', edgeIdx)}
                              x1={start.x}
                              y1={start.y}
                              x2={end.x}
                              y2={end.y}
                              className="stroke-gold-400"
                              strokeWidth={bIdx === 0 ? "1.5" : "0.75"}
                              strokeOpacity={assembled1 && assembled2 ? "0.65" : "0.2"}
                              strokeDasharray={bIdx === 6 || bIdx === 7 ? "2 2" : "none"}
                            />
                          );
                        })}

                        {/* Interactive Floor Slices (Horizontal floor boundaries) */}
                        {relativeFloorPlates.map((plate, pIdx) => {
                          const assembledSlice = isAssembled(plate[0]);
                          if (!assembledSlice) return null;

                          const projPlate = plate.map(pt => project3DTo2D(pt));
                          const pointsString = projPlate.map(pt => `${pt.x},${pt.y}`).join(' ');

                          return (
                            <polygon
                              key={getWireKey(bIdx, 'floor', pIdx)}
                              points={pointsString}
                              fill="none"
                              stroke="rgba(197, 160, 89, 0.25)"
                              strokeWidth="0.45"
                              className="hover:stroke-gold-400 hover:fill-gold-400/5 transition-all duration-300"
                            />
                          );
                        })}
                      </g>
                    );
                  })}

                  {/* Horizontal Blue Laser Scanning Slice Sweep HUD */}
                  <g>
                    <line
                      x1="10"
                      y1={scanningY + 110}
                      x2="330"
                      y2={scanningY + 110}
                      className="stroke-amber-500/40"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="170"
                      cy={scanningY + 110}
                      r="4"
                      className="fill-amber-400"
                    />
                  </g>
                </g>
              </svg>

              {/* Dynamic Coordinate Telemetry Panel Overlay */}
              <div className="absolute bottom-1 right-2 text-right font-mono text-[7px] text-charcoal-400 flex flex-col gap-0.5">
                <span>ROT_SPEED: 0.4rad/s</span>
                <span>MESH: STACKED_CUBES_22</span>
                <span>SYS_TEMP: DYN_OK</span>
              </div>
            </div>

            {/* Serif Display Brand Logo Wordmark */}
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              className="font-serif text-3xl md:text-4.2xl tracking-[0.25em] text-white font-bold ml-[0.25em] uppercase text-center"
            >
              Gaur Bento
            </motion.h2>

            {/* Sleek Liquid Load Progress Meter */}
            <div className="w-48 my-5 h-[2px] bg-charcoal-800 rounded-full relative overflow-hidden mx-auto">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-100 ease-out shadow-[0_0_8px_rgba(197,160,89,0.5)]" 
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            {/* Elegant Spaced Subtitles & Coordinate Logs */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[10px] sm:text-[11px] font-mono tracking-[0.28em] text-gold-500 font-extrabold ml-[0.28em] uppercase max-w-sm mx-auto leading-relaxed"
            >
              Crafting Tomorrow's Investment Address
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[8px] sm:text-[9.5px] font-mono tracking-[0.22em] text-charcoal-405 ml-[0.22em] uppercase mt-2.5 flex items-center justify-center gap-1.5"
            >
              <span>SECTOR 19, YAMUNA EXPRESSWAY</span>
              <span className="text-gold-500/50">•</span>
              <span className="text-white font-bold">{loadingProgress}% SECURED</span>
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
