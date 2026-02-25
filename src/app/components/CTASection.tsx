import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={
          isInView
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.95 }
        }
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto relative"
      >
        {/* Main CTA Card */}
        <div
          className="relative rounded-3xl p-12 md:p-16 overflow-hidden"
          style={{
            background: 'rgba(26, 26, 28, 0.6)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(0, 245, 255, 0.2)',
          }}
        >
          {/* Animated gradient background */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                'linear-gradient(135deg, rgba(0, 245, 255, 0.2) 0%, rgba(138, 43, 226, 0.2) 100%)',
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          {/* Floating particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-[#00F5FF] rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                background: 'rgba(0, 245, 255, 0.1)',
                border: '1px solid rgba(0, 245, 255, 0.3)',
              }}
            >
              <Sparkles size={16} className="text-[#00F5FF]" />
              <span className="text-sm text-[#00F5FF] font-medium">
                Ready to Go Global?
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl mb-6"
              style={{ fontFamily: "'Clash Display', sans-serif" }}
            >
              Let's Scale Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
                Global Presence
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ delay: 0.4 }}
              className="text-xl text-white/70 mb-10 max-w-2xl mx-auto"
            >
              Join the world's leading brands who trust us with their
              localization. Get started with a free consultation and
              discover how we can transform your global strategy.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 245, 255, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="group px-8 py-4 rounded-xl font-semibold text-[#0B0B0C] flex items-center gap-2 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)',
                }}
              >
                <span>Get Free Consultation</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <ArrowRight size={20} />
                </motion.div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-xl font-semibold transition-all"
                style={{
                  background: 'rgba(0, 245, 255, 0.1)',
                  border: '1px solid rgba(0, 245, 255, 0.3)',
                  color: '#00F5FF',
                }}
              >
                View Pricing
              </motion.button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-white/50"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#00F5FF] rounded-full" />
                <span>ISO 17100:2015 Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#00F5FF] rounded-full" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#00F5FF] rounded-full" />
                <span>98% Client Satisfaction</span>
              </div>
            </motion.div>
          </div>

          {/* Corner accents */}
          <div
            className="absolute top-0 left-0 w-32 h-32 opacity-50"
            style={{
              background:
                'radial-gradient(circle at top left, rgba(0, 245, 255, 0.3), transparent)',
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-32 h-32 opacity-50"
            style={{
              background:
                'radial-gradient(circle at bottom right, rgba(138, 43, 226, 0.3), transparent)',
            }}
          />
        </div>
      </motion.div>

      {/* Background glow effect */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] pointer-events-none opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 245, 255, 0.2), transparent 60%)',
          filter: 'blur(100px)',
        }}
      />
    </section>
  );
}
