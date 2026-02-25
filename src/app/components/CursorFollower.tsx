import { useEffect } from 'react';
import { motion, useMotionValue } from 'motion/react';

export function CursorFollower() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Disable cursor follower entirely on touch devices or when user prefers reduced motion
    if (isTouchDevice || prefersReducedMotion) {
      return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      // Use motion values instead of React state to avoid rerenders
      x.set(e.clientX - 20);
      y.set(e.clientY - 20);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        scale.set(1.5);
      } else {
        scale.set(1);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed z-50 rounded-full mix-blend-screen"
      style={{
        x,
        y,
        scale,
        width: '40px',
        height: '40px',
        border: '2px solid rgba(0, 245, 255, 0.5)',
        boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)',
      }}
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 28,
      }}
    />
  );
}
