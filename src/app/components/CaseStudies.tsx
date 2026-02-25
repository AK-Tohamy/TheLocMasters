import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { ArrowRight, TrendingUp, Users, Globe } from 'lucide-react';

interface CaseStudy {
  title: string;
  industry: string;
  challenge: string;
  result: string;
  stats: {
    label: string;
    value: string;
    icon: React.ReactNode;
  }[];
  techStack: string[];
  gradient: string;
}

const caseStudies: CaseStudy[] = [
  {
    title: 'Global E-Commerce Platform',
    industry: 'Technology',
    challenge: 'Localize platform for 15 MENA markets while maintaining brand consistency',
    result: 'Successfully launched in all markets with culturally adapted UI/UX',
    stats: [
      { label: 'User Retention', value: '+45%', icon: <TrendingUp size={20} /> },
      { label: 'Market Penetration', value: '15', icon: <Globe size={20} /> },
      { label: 'User Satisfaction', value: '4.8/5', icon: <Users size={20} /> },
    ],
    techStack: ['Trados', 'MemoQ', 'Custom API'],
    gradient: 'from-[#00F5FF] to-[#0080FF]',
  },
  {
    title: 'Medical Device Documentation',
    industry: 'Healthcare',
    challenge: 'Translate 50,000+ pages of technical documentation for FDA approval',
    result: 'All documentation approved on first submission',
    stats: [
      { label: 'Accuracy Rate', value: '99.9%', icon: <TrendingUp size={20} /> },
      { label: 'Languages', value: '12', icon: <Globe size={20} /> },
      { label: 'Pages Translated', value: '50K+', icon: <Users size={20} /> },
    ],
    techStack: ['SDL', 'Veeva Vault', 'Custom QA'],
    gradient: 'from-[#8A2BE2] to-[#FF00FF]',
  },
  {
    title: 'Legal Contract Localization',
    industry: 'Legal',
    challenge: 'Localize complex legal documents for international merger',
    result: 'Deal closed 2 weeks ahead of schedule',
    stats: [
      { label: 'Time Saved', value: '2 Weeks', icon: <TrendingUp size={20} /> },
      { label: 'Jurisdictions', value: '8', icon: <Globe size={20} /> },
      { label: 'Documents', value: '500+', icon: <Users size={20} /> },
    ],
    techStack: ['Phrase', 'Memsource', 'Legal DB'],
    gradient: 'from-[#00F5FF] to-[#8A2BE2]',
  },
];

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative group"
      style={{
        background: 'rgba(26, 26, 28, 0.5)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0, 245, 255, 0.1)',
        borderRadius: '1.5rem',
        padding: '2rem',
      }}
    >
      {/* Gradient accent */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${study.gradient}`}
        style={{ borderRadius: '1.5rem 1.5rem 0 0' }}
      />

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-[#00F5FF] uppercase tracking-wider">{study.industry}</span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="w-8 h-8 rounded-full bg-[#00F5FF]/10 flex items-center justify-center"
          >
            <ArrowRight size={16} className="text-[#00F5FF]" />
          </motion.button>
        </div>
        <h3 className="text-2xl md:text-3xl mb-4" style={{ fontFamily: "'Clash Display', sans-serif" }}>
          {study.title}
        </h3>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <p className="text-white/60 text-sm mb-1">Challenge</p>
          <p className="text-white/90">{study.challenge}</p>
        </div>
        <div>
          <p className="text-white/60 text-sm mb-1">Result</p>
          <p className="text-white/90">{study.result}</p>
        </div>
      </div>

      {/* Impact Bubbles */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {study.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: 0.4 + i * 0.1, type: 'spring' }}
            className="text-center p-4 rounded-xl"
            style={{
              background: 'rgba(0, 245, 255, 0.05)',
              border: '1px solid rgba(0, 245, 255, 0.2)',
            }}
          >
            <div className="text-[#00F5FF] flex justify-center mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-xs text-white/60">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Tech Stack */}
      <div>
        <p className="text-white/60 text-sm mb-2">Tech Stack</p>
        <div className="flex flex-wrap gap-2">
          {study.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-sm"
              style={{
                background: 'rgba(138, 43, 226, 0.2)',
                border: '1px solid rgba(138, 43, 226, 0.3)',
                color: '#8A2BE2',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function CaseStudies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="case-studies" className="py-24 px-6">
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
            Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">Impact</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Real results from real partnerships. See how we've helped businesses scale globally.
          </p>
        </motion.div>

        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.title} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
