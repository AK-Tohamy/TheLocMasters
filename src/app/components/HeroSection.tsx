import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? undefined : { duration: 0.8 }}
          className="space-y-8"
        >
          {/* Kinetic Typography */}
          <div className="overflow-hidden">
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight"
              style={{ fontFamily: "'Clash Display', sans-serif" }}
            >
              {['TRANSPOSE', 'CULTURE.', 'SCALE', 'GLOBALLY.'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={
                    prefersReducedMotion ? false : { y: 100, opacity: 0 }
                  }
                  animate={prefersReducedMotion ? undefined : { y: 0, opacity: 1 }}
                  transition={
                    prefersReducedMotion ? undefined : { delay: i * 0.15, duration: 0.6 }
                  }
                  className={`inline-block ${
                    i % 2 === 0 ? 'text-white' : 'text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]'
                  } ${i === 1 || i === 3 ? 'ml-4' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Precision-engineered localization for the world's most ambitious brands.
            <br />
            <span className="text-[#00F5FF]">From Cairo to the Cloud.</span>
          </motion.p>

          {/* Glassmorphic CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <motion.button
              className="relative group px-8 py-4 rounded-full overflow-hidden"
              style={{
                background: 'rgba(0, 245, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '2px solid transparent',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2 text-white font-semibold">
                Explore Our Impact
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </span>
              
              {/* Animated border */}
              <motion.span
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #00F5FF, #8A2BE2, #00F5FF)',
                  backgroundSize: '200% 100%',
                }}
                animate={{
                  backgroundPosition: ['0% 0%', '200% 0%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              
              {/* Glow effect */}
              <span
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  boxShadow: '0 0 30px rgba(0, 245, 255, 0.6), 0 0 60px rgba(138, 43, 226, 0.4)',
                }}
              />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0B0B0C] to-transparent" />
    </section>
  );
}
