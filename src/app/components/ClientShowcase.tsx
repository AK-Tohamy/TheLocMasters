import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface Client {
  name: string;
  color: string;
}

const clients: Client[] = [
  { name: 'Microsoft', color: '#00A4EF' },
  { name: 'Google', color: '#4285F4' },
  { name: 'Nintendo', color: '#E60012' },
  { name: 'PlayStation', color: '#003087' },
  { name: 'Amazon', color: '#FF9900' },
  { name: 'Apple', color: '#A6A6A6' },
];

export function ClientShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className="text-center mb-12"
        >
          <p className="text-white/60 text-sm uppercase tracking-widest mb-4">
            Trusted By Industry Leaders
          </p>
          <h2
            className="text-3xl md:text-4xl"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            Delivering Results to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
              Global Brands
            </span>
          </h2>
        </motion.div>

        {/* Client Grid */}
        <div className="relative">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {clients.map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 30 }
                }
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                className="relative group"
              >
                <div
                  className="h-28 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    background: 'rgba(26, 26, 28, 0.5)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0, 245, 255, 0.1)',
                  }}
                >
                  {/* Client Name */}
                  <div className="relative">
                    <span
                      className="text-xl font-bold transition-all duration-300 group-hover:scale-110 inline-block"
                      style={{
                        fontFamily: "'Clash Display', sans-serif",
                        color: client.color,
                        textShadow: `0 0 20px ${client.color}40`,
                      }}
                    >
                      {client.name}
                    </span>

                    {/* Glow effect on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                      style={{
                        background: client.color,
                        zIndex: -1,
                      }}
                    />
                  </div>

                  {/* Border glow on hover */}
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      border: `1px solid ${client.color}60`,
                      boxShadow: `0 0 20px ${client.color}40`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { label: 'Fortune 500 Companies', value: '50+' },
            { label: 'Languages Supported', value: '120+' },
            { label: 'Projects Completed', value: '15K+' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl"
              style={{
                background: 'rgba(26, 26, 28, 0.3)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 245, 255, 0.1)',
              }}
            >
              <div
                className="text-4xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]"
                style={{ fontFamily: "'Clash Display', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(138, 43, 226, 0.3), transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
    </section>
  );
}
