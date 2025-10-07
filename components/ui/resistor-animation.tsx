'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function ResistorAnimation() {
  const [windowDimensions, setWindowDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
      
      const handleResize = () => {
        setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
      };
      
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20 dark:opacity-30">
      {/* Floating Resistors */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * windowDimensions.width,
            y: windowDimensions.height + 100,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: -100,
            rotate: Math.random() * 360 + 360,
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear",
          }}
        >
          <svg
            width="60"
            height="20"
            viewBox="0 0 60 20"
            fill="none"
            className="text-cyan-500/20 dark:text-cyan-400/30"
          >
            {/* Resistor body */}
            <rect
              x="15"
              y="6"
              width="30"
              height="8"
              fill="currentColor"
              rx="1"
            />
            {/* Left lead */}
            <line
              x1="0"
              y1="10"
              x2="15"
              y2="10"
              stroke="currentColor"
              strokeWidth="2"
            />
            {/* Right lead */}
            <line
              x1="45"
              y1="10"
              x2="60"
              y2="10"
              stroke="currentColor"
              strokeWidth="2"
            />
            {/* Color bands */}
            <rect x="20" y="6" width="2" height="8" fill="#ff6b6b" />
            <rect x="26" y="6" width="2" height="8" fill="#4ecdc4" />
            <rect x="32" y="6" width="2" height="8" fill="#45b7d1" />
            <rect x="38" y="6" width="2" height="8" fill="#f9ca24" />
          </svg>
        </motion.div>
      ))}
      
      {/* Floating Capacitors */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`cap-${i}`}
          className="absolute"
          initial={{
            x: Math.random() * windowDimensions.width,
            y: -100,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: windowDimensions.height + 100,
            rotate: Math.random() * 360 + 360,
          }}
          transition={{
            duration: 25 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 25,
            ease: "linear",
          }}
        >
          <svg
            width="40"
            height="30"
            viewBox="0 0 40 30"
            fill="none"
            className="text-purple-500/20 dark:text-purple-400/30"
          >
            {/* Left plate */}
            <rect x="15" y="5" width="3" height="20" fill="currentColor" />
            {/* Right plate */}
            <rect x="22" y="5" width="3" height="20" fill="currentColor" />
            {/* Left lead */}
            <line x1="0" y1="15" x2="15" y2="15" stroke="currentColor" strokeWidth="2" />
            {/* Right lead */}
            <line x1="25" y1="15" x2="40" y2="15" stroke="currentColor" strokeWidth="2" />
          </svg>
        </motion.div>
      ))}

      {/* Floating LEDs */}
      {Array.from({ length: 4 }).map((_, i) => (
        <motion.div
          key={`led-${i}`}
          className="absolute"
          initial={{
            x: Math.random() * windowDimensions.width,
            y: windowDimensions.height + 100,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: -100,
            rotate: Math.random() * 360 + 360,
          }}
          transition={{
            duration: 28 + Math.random() * 12,
            repeat: Infinity,
            delay: Math.random() * 28,
            ease: "linear",
          }}
        >
          <svg
            width="30"
            height="25"
            viewBox="0 0 30 25"
            fill="none"
            className="text-red-500/20 dark:text-red-400/30"
          >
            {/* LED body (rounded rectangle) */}
            <rect 
              x="10" 
              y="8" 
              width="10" 
              height="12" 
              fill="currentColor" 
              rx="2"
            />
            {/* Light rays */}
            <path d="M22 10 L26 6" stroke="currentColor" strokeWidth="1" />
            <path d="M22 12 L28 12" stroke="currentColor" strokeWidth="1" />
            <path d="M22 14 L26 18" stroke="currentColor" strokeWidth="1" />
            {/* Leads */}
            <line x1="0" y1="12" x2="10" y2="12" stroke="currentColor" strokeWidth="2" />
            <line x1="20" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="2" />
          </svg>
        </motion.div>
      ))}

      {/* Floating Transistors */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={`transistor-${i}`}
          className="absolute"
          initial={{
            x: Math.random() * windowDimensions.width,
            y: -100,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: windowDimensions.height + 100,
            rotate: Math.random() * 360 + 360,
          }}
          transition={{
            duration: 35 + Math.random() * 15,
            repeat: Infinity,
            delay: Math.random() * 35,
            ease: "linear",
          }}
        >
          <svg
            width="40"
            height="30"
            viewBox="0 0 40 30"
            fill="none"
            className="text-blue-500/20 dark:text-blue-400/30"
          >
            {/* Transistor body */}
            <circle cx="20" cy="15" r="8" fill="currentColor" />
            {/* Base */}
            <line x1="0" y1="15" x2="12" y2="15" stroke="currentColor" strokeWidth="2" />
            {/* Collector */}
            <line x1="20" y1="5" x2="20" y2="7" stroke="currentColor" strokeWidth="2" />
            <line x1="20" y1="0" x2="20" y2="5" stroke="currentColor" strokeWidth="2" />
            {/* Emitter */}
            <line x1="20" y1="23" x2="20" y2="25" stroke="currentColor" strokeWidth="2" />
            <line x1="20" y1="25" x2="20" y2="30" stroke="currentColor" strokeWidth="2" />
            {/* Arrow */}
            <path d="M18 22 L20 25 L22 22" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </motion.div>
      ))}

      {/* Floating Diodes */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={`diode-${i}`}
          className="absolute"
          initial={{
            x: Math.random() * windowDimensions.width,
            y: -100,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: windowDimensions.height + 100,
            rotate: Math.random() * 360 + 360,
          }}
          transition={{
            duration: 22 + Math.random() * 8,
            repeat: Infinity,
            delay: Math.random() * 22,
            ease: "linear",
          }}
        >
          <svg
            width="35"
            height="20"
            viewBox="0 0 35 20"
            fill="none"
            className="text-orange-500/20 dark:text-orange-400/30"
          >
            {/* Diode body (triangle) */}
            <path 
              d="M15 6 L25 10 L15 14 Z" 
              fill="currentColor"
            />
            {/* Cathode line */}
            <line x1="25" y1="6" x2="25" y2="14" stroke="currentColor" strokeWidth="2" />
            {/* Left lead */}
            <line x1="0" y1="10" x2="15" y2="10" stroke="currentColor" strokeWidth="2" />
            {/* Right lead */}
            <line x1="25" y1="10" x2="35" y2="10" stroke="currentColor" strokeWidth="2" />
          </svg>
        </motion.div>
      ))}

      {/* Floating ICs */}
      {Array.from({ length: 4 }).map((_, i) => (
        <motion.div
          key={`ic-${i}`}
          className="absolute"
          initial={{
            x: Math.random() * windowDimensions.width,
            y: windowDimensions.height + 100,
            rotate: 0,
          }}
          animate={{
            y: -100,
            rotate: 360,
          }}
          transition={{
            duration: 30 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 30,
            ease: "linear",
          }}
        >
          <svg
            width="50"
            height="30"
            viewBox="0 0 50 30"
            fill="none"
            className="text-green-500/20 dark:text-green-400/30"
          >
            {/* IC body */}
            <rect x="10" y="5" width="30" height="20" fill="currentColor" rx="2" />
            {/* Notch */}
            <path d="M20 5 Q25 0 30 5" fill="none" stroke="currentColor" strokeWidth="1" />
            {/* Pins */}
            {Array.from({ length: 4 }).map((_, pinIndex) => (
              <g key={pinIndex}>
                <rect x="5" y={8 + pinIndex * 4} width="5" height="1" fill="currentColor" />
                <rect x="40" y={8 + pinIndex * 4} width="5" height="1" fill="currentColor" />
              </g>
            ))}
          </svg>
        </motion.div>
      ))}
    </div>
  );
}