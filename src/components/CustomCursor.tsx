import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth following with springs
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);
  
  const springDotConfig = { damping: 20, stiffness: 400, mass: 0.1 };
  const dotX = useSpring(0, springDotConfig);
  const dotY = useSpring(0, springDotConfig);

  useEffect(() => {
    // Determine initially if device has coarse pointer (touch device)
    if (window.matchMedia("(pointer: coarse)").matches) {
      return; 
    }

    function mouseMove(e: MouseEvent) {
      setIsVisible(true);
      // Offset by half of cursor dimension to center it (outer ring is 32x32, inner dot is 8x8)
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over interactive elements
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') !== null ||
        target.closest('button') !== null ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', mouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, dotX, dotY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer subtle ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-9999 border-2 border-[#128a43] mix-blend-difference hidden md:block"
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isHovering ? 1.6 : 1,
          opacity: isHovering ? 0 : 0.6,
          backgroundColor: isHovering ? "rgba(18, 138, 67, 0.1)" : "transparent"
        }}
        transition={{ duration: 0.2 }}
      />
      {/* Inner solid dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#128a43] pointer-events-none z-10000 hidden md:block"
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isHovering ? 4 : 1,
          opacity: isHovering ? 0.4 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
};

export default CustomCursor;
