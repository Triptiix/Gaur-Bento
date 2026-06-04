/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface MagneticProps {
  children: React.ReactElement;
  range?: number; // Interactive radius (in px) 
  strength?: number; // Strength of the magnetic pull (0.1 to 0.5)
  className?: string;
}

export default function Magnetic({ children, range = 75, strength = 0.35, className = "inline-block" }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset2d] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Center point of the trigger element
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Relative distance vector from center
    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;

    // Euclidean distance
    const distance = Math.hypot(deltaX, deltaY);

    if (distance < range) {
      // Pull proportional to closeness
      setOffset2d({ 
        x: deltaX * strength, 
        y: deltaY * strength 
      });
    } else {
      setOffset2d({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setOffset2d({ x: 0, y: 0 });
  };

  // We listen on the document window level when mouse is active, or local element listeners
  // Listening locally is more efficient and reliable inside complex layouts
  const { x, y } = offset;

  // Ultra-responsive spring parameters mimicking high-end physical click mechanisms
  const physicsSpring: any = {
    type: "spring",
    stiffness: 120,
    damping: 14,
    mass: 0.12,
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => handleMouseMove(e.nativeEvent)}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={physicsSpring}
      className={className}
      style={{ willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}
