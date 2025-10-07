'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

const AnimatedBackground = () => {
  const numDots = 50;
  const gridSize = 100;

  const dots = useMemo(() => {
    const dotArray = [];
    for (let i = 0; i < numDots; i++) {
      dotArray.push({
        id: i,
        cx: Math.random() * 100,
        cy: Math.random() * 100,
      });
    }
    return dotArray;
  }, []);

  const paths = useMemo(() => {
    const pathArray = [];
    for (let i = 0; i < 5; i++) {
      const start = dots[Math.floor(Math.random() * numDots)];
      const end = dots[Math.floor(Math.random() * numDots)];
      pathArray.push({
        id: i,
        d: `M ${start.cx},${start.cy} Q ${Math.random() * 100},${Math.random() * 100} ${end.cx},${end.cy}`,
        duration: Math.random() * 5 + 5,
        delay: Math.random() * 5,
      });
    }
    return pathArray;
  }, [dots]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-slate-950">
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 100 100"
      >
        {/* Grid dots */}
        {dots.map((dot) => (
          <motion.circle
            key={dot.id}
            cx={dot.cx}
            cy={dot.cy}
            r={0.3}
            fill="#384256"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />
        ))}

        {/* Animated paths */}
        {paths.map((path) => (
          <g key={path.id}>
            <path
              d={path.d}
              fill="none"
              stroke="rgba(56, 66, 86, 0.3)"
              strokeWidth={0.1}
            />
            <motion.circle
              r={0.5}
              fill="rgba(0, 255, 255, 0.7)"
              className="glow"
            >
              <animateMotion
                dur={`${path.duration}s`}
                repeatCount="indefinite"
                path={path.d}
                begin={`${path.delay}s`}
              />
            </motion.circle>
          </g>
        ))}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
      <style jsx>{`
        .glow {
          filter: drop-shadow(0 0 3px rgba(0, 255, 255, 0.8));
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;
