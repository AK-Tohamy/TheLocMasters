import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { Code, Smartphone, Users, Award, Globe, Zap } from 'lucide-react';

interface BentoCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

const BentoCard = React.memo(function BentoCard({ title, description, icon, className = '', children }: BentoCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5 }}
      className={`relative group p-6 rounded-2xl overflow-hidden ${className}`}
      style={{
        background: 'rgba(26, 26, 28, 0.5)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0, 245, 255, 0.1)',
      }}
      whileHover={{
        scale: 1.02,
        borderColor: 'rgba(0, 245, 255, 0.3)',
      }}
    >
      {/* Gradient overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
        style={{
          background: 'linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)',
        }}
      />

      <div className="relative z-10">
        <div className="text-[#00F5FF] mb-4">{icon}</div>
        <h3 className="text-2xl mb-2" style={{ fontFamily: "'Clash Display', sans-serif" }}>
          {title}
        </h3>
        <p className="text-white/70 mb-4">{description}</p>
        {children}
      </div>
    </motion.div>
  );
});

function CounterCard() {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = 3500;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  return (
    <BentoCard
      title="Global Expert Network"
      description="Professional linguists and industry specialists"
      icon={<Users size={32} />}
      className="col-span-1"
    >
      <div ref={ref} className="relative">
        <motion.div
          className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]"
          style={{
            fontFamily: "'Clash Display', sans-serif",
            textShadow: '0 0 30px rgba(0, 245, 255, 0.5)',
          }}
        >
          {count.toLocaleString()}+
        </motion.div>
        <p className="text-sm text-white/60 mt-2">Experts Worldwide</p>
      </div>
    </BentoCard>
  );
}

const PHONE_LANGUAGES = ['English', 'العربية', '中文', 'Español'] as const;

function PhoneMockup() {
  const [language, setLanguage] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const interval = setInterval(() => {
      setLanguage((prev) => (prev + 1) % PHONE_LANGUAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <BentoCard
      title="Mobile App Localization"
      description="Seamless adaptation across all platforms"
      icon={<Smartphone size={32} />}
      className="col-span-1 md:col-span-2"
    >
      <div className="relative mt-4">
        <motion.div
          className="w-40 h-72 mx-auto rounded-3xl p-4"
          style={{
            background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(138, 43, 226, 0.1))',
            border: '2px solid rgba(0, 245, 255, 0.2)',
          }}
          animate={{
            rotateY: [0, 8, 0, -8, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="bg-[#0B0B0C] rounded-2xl h-full p-4 flex flex-col items-center justify-center">
            <motion.div
              key={language}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <div className="text-[#00F5FF] text-sm mb-2">Welcome</div>
              <div className="text-white text-xl font-bold">{PHONE_LANGUAGES[language]}</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </BentoCard>
  );
}

function CodeSnippet() {
  return (
    <BentoCard
      title="Technical Translation"
      description="API docs, code comments, and technical content"
      icon={<Code size={32} />}
      className="col-span-1 md:col-span-2"
    >
      <div
        className="mt-4 p-4 rounded-lg overflow-hidden"
        style={{
          background: 'rgba(0, 0, 0, 0.5)',
          border: '1px solid rgba(0, 245, 255, 0.2)',
        }}
      >
        <pre className="text-sm text-[#00F5FF] font-mono">
          <code>
            {`// Original: English
const greeting = "Hello, World!";

// Translated: Japanese
const greeting = "こんにちは世界！";

// Localized with context
const culturalGreeting = "ようこそ！";`}
          </code>
        </pre>
      </div>
    </BentoCard>
  );
}

function ISOBadge() {
  return (
    <BentoCard
      title="ISO Certified Quality"
      description="ISO 17100:2015 certified translation services"
      icon={<Award size={32} />}
      className="col-span-1"
    >
      <motion.div
        className="mt-4 w-32 h-32 mx-auto rounded-full flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(138, 43, 226, 0.2))',
          border: '2px solid rgba(0, 245, 255, 0.3)',
        }}
        animate={{
          rotateY: [0, 180, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="text-center">
          <div className="text-[#00F5FF] font-bold text-2xl">ISO</div>
          <div className="text-white/80 text-sm">17100:2015</div>
        </div>
      </motion.div>
    </BentoCard>
  );
}

export function BentoGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl md:text-6xl mb-6"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">Localization OS</span> You Install
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Not just a service vendor. We're your high-end tech partner for global expansion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CodeSnippet />
          <CounterCard />
          <PhoneMockup />
          <ISOBadge />
        </div>
      </div>
    </section>
  );
}