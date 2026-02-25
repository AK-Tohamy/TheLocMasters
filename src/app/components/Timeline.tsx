import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const events: TimelineEvent[] = [
  {
    year: '2001',
    title: 'Foundation',
    description: 'TheLocMasters established with a vision to revolutionize localization services',
  },
  {
    year: '2005',
    title: 'ISO Certification',
    description: 'Achieved ISO 9001 certification, setting quality standards',
  },
  {
    year: '2010',
    title: 'Global Expansion',
    description: 'Expanded operations to serve clients across 50+ countries',
  },
  {
    year: '2015',
    title: 'Tech Innovation',
    description: 'Launched proprietary translation management platform',
  },
  {
    year: '2020',
    title: 'AI Integration',
    description: 'Integrated advanced AI tools while maintaining human expertise',
  },
  {
    year: '2025',
    title: 'Industry Leader',
    description: '3,500+ experts serving Fortune 500 companies worldwide',
  },
];

function TimelineItem({ event, index }: { event: TimelineEvent; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      transition={{ duration: 0.6 }}
      className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Content */}
      <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
        <motion.div
          className="inline-block p-6 rounded-xl"
          style={{
            background: 'rgba(26, 26, 28, 0.5)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(0, 245, 255, 0.1)',
          }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-[#00F5FF] font-bold text-3xl mb-2" style={{ fontFamily: "'Clash Display', sans-serif" }}>
            {event.year}
          </div>
          <h4 className="text-xl font-semibold mb-2">{event.title}</h4>
          <p className="text-white/70">{event.description}</p>
        </motion.div>
      </div>

      {/* Center dot */}
      <motion.div
        className="relative w-6 h-6 rounded-full bg-[#00F5FF] flex-shrink-0 z-10"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.3, type: 'spring' }}
        style={{
          boxShadow: '0 0 20px rgba(0, 245, 255, 0.6)',
        }}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#00F5FF] opacity-75" />
      </motion.div>

      {/* Spacer */}
      <div className="flex-1" />
    </motion.div>
  );
}

export function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-20"
        >
          <h2
            className="text-5xl md:text-6xl mb-6"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">Journey</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Over two decades of innovation, excellence, and growth in localization services
          </p>
        </motion.div>

        {/* Vertical line */}
        <div className="relative">
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
            style={{
              background: 'linear-gradient(180deg, transparent, #00F5FF, #8A2BE2, transparent)',
            }}
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5 }}
          />

          <div className="space-y-16">
            {events.map((event, index) => (
              <TimelineItem key={event.year} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
