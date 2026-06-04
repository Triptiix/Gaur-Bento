/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  initialX: number;
  initialY: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  maxOpacity: number;
  rangeY: number;
  driftX: number;
}

interface AmbientOrb {
  id: number;
  initialX: number;
  initialY: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  maxOpacity: number;
  blurSize: number;
}

export default function FramerMotionParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [orbs, setOrbs] = useState<AmbientOrb[]>([]);

  useEffect(() => {
    // Generate random stable coordinates and sizes on the client side only
    const goldTones = [
      '#dfa04e', // Elite Bento gold
      '#ffd580', // Lighter champagne gold
      '#fbbf24', // Amber glow
    ];

    // Generate crisp micro-dust particles
    const generatedParticles: Particle[] = Array.from({ length: 28 }).map((_, i) => {
      const size = Math.random() * 2 + 0.8; // fine grain
      const isGold = Math.random() > 0.3;
      return {
        id: i,
        initialX: Math.random() * 100, // percentage-based width
        initialY: Math.random() * 100, // percentage-based height
        size,
        duration: Math.random() * 20 + 15, // ultra slow luxury drift
        delay: Math.random() * -30, // fully randomized startup stagger
        color: isGold ? goldTones[Math.floor(Math.random() * goldTones.length)] : '#ffffff',
        maxOpacity: Math.random() * 0.38 + 0.08,
        rangeY: -(Math.random() * 180 + 120),
        driftX: (Math.random() - 0.5) * 85,
      };
    });

    // Generate larger volumetric ambient orbs for three-dimensional background depth
    const generatedOrbs: AmbientOrb[] = Array.from({ length: 4 }).map((_, i) => {
      const size = Math.random() * 120 + 100; // 100px to 220px soft blobs
      return {
        id: i,
        initialX: Math.random() * 85 + 5,
        initialY: Math.random() * 75 + 10,
        size,
        duration: Math.random() * 25 + 25, // 25s to 50s cyclic orbit
        delay: Math.random() * -45,
        color: goldTones[i % goldTones.length],
        maxOpacity: Math.random() * 0.05 + 0.02, // extremely subtle & classy
        blurSize: Math.random() * 60 + 50, // high blur
      };
    });

    setParticles(generatedParticles);
    setOrbs(generatedOrbs);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-[1]" id="framer-motion-particle-container">
      {/* Layer 1: Volumetric Ambient Space Glow Orbs */}
      {orbs.map((orb) => (
        <motion.div
          key={`orb-${orb.id}`}
          className="absolute rounded-full filter"
          style={{
            left: `${orb.initialX}%`,
            top: `${orb.initialY}%`,
            width: orb.size,
            height: orb.size,
            backgroundColor: orb.color,
            filter: `blur(${orb.blurSize}px)`,
          }}
          animate={{
            x: [0, Math.sin(orb.id) * 60, Math.cos(orb.id) * -40, 0],
            y: [0, Math.cos(orb.id) * -50, Math.sin(orb.id) * 70, 0],
            opacity: [orb.maxOpacity, orb.maxOpacity * 1.5, orb.maxOpacity * 0.6, orb.maxOpacity],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            delay: orb.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Layer 2: Delicate Floating Gold Star Dust */}
      {particles.map((p) => (
        <motion.div
          key={`dust-${p.id}`}
          className="absolute rounded-full"
          style={{
            left: `${p.initialX}%`,
            top: `${p.initialY}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: p.size > 1.8 ? `0 0 6px ${p.color}` : 'none',
          }}
          animate={{
            y: [0, p.rangeY],
            x: [0, p.driftX, 0],
            opacity: [0, p.maxOpacity, p.maxOpacity * 0.7, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
