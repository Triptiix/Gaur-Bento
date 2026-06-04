/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  asBg?: boolean;
  style?: React.CSSProperties;
}

export default function ProgressiveImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  asBg = false,
  style = {},
}: ProgressiveImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [lowResSrc, setLowResSrc] = useState<string>('');

  // Helper to dynamically modify Unsplash URL for high-performance blur-up loading placeholders
  useEffect(() => {
    if (src.includes('unsplash.com')) {
      // Create a super lightweight low-res blurry variant
      const baseUrl = src.split('?')[0];
      setLowResSrc(`${baseUrl}?auto=format&fit=crop&w=30&q=20&blur=8`);
    } else {
      // Fallback tiny colored placeholder
      setLowResSrc('');
    }
  }, [src]);

  // Handle direct image load
  useEffect(() => {
    // Reset state when source changes
    setIsLoaded(false);
    
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setIsLoaded(true);
    };
  }, [src]);

  if (asBg) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={style}>
        {/* Placeholder: Blurred Low-Res background */}
        <AnimatePresence>
          {!isLoaded && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-charcoal-900 z-10"
              style={{
                backgroundImage: lowResSrc ? `url('${lowResSrc}')` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'blur(12px)',
                transform: 'scale(1.1)',
              }}
            >
              {/* Shimmer overlay for smooth feedback */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_2s_infinite]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* High-res actual background image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${src}')`,
          }}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden flex items-center justify-center ${className}`}>
      {/* Low-Res Blurred Placeholder */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-charcoal-50 flex items-center justify-center z-10"
          >
            {lowResSrc ? (
              <img
                src={lowResSrc}
                alt=""
                className="w-full h-full object-cover filter blur-md transform scale-110"
                referrerPolicy="no-referrer"
              />
            ) : (
              // Luxury minimal placeholder skeleton
              <div className="w-full h-full bg-charcoal-100 flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-gold-500/20 border-t-gold-500 rounded-full animate-spin" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Image */}
      <motion.img
        src={src}
        alt={alt}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`${imgClassName}`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
