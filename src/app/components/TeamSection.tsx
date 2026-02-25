import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Linkedin, Mail } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  imageUrl: string;
}

const placeholderAvatar =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Cdefs%3E%3CradialGradient id=%22g%22 cx=%220.5%22 cy=%220.2%22 r=%220.8%22%3E%3Cstop offset=%220%25%22 stop-color=%22%2300F5FF%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%230B0B0C%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width=%2264%22 height=%2264%22 rx=%2212%22 ry=%2212%22 fill=%22url(%23g)%22/%3E%3Ccircle cx=%2232%22 cy=%2226%22 r=%2212%22 fill=%22%230B0B0C%22 fill-opacity=%220.85%22/%3E%3Cpath d=%22M16 54c3-8 9-12 16-12s13 4 16 12%22 stroke=%22%2300F5FF%22 stroke-width=%222%22 fill=%22none%22 stroke-linecap=%22round%22/%3E%3C/svg%3E';

const team: TeamMember[] = [
  {
    name: 'Sarah Chen',
    role: 'Chief Localization Officer',
    specialty: 'Technical Translation',
    imageUrl: placeholderAvatar,
  },
  {
    name: 'Ahmed Hassan',
    role: 'MENA Regional Director',
    specialty: 'Arabic Localization',
    imageUrl: placeholderAvatar,
  },
  {
    name: 'Maria Rodriguez',
    role: 'Quality Assurance Lead',
    specialty: 'ISO Compliance',
    imageUrl: placeholderAvatar,
  },
  {
    name: 'James Liu',
    role: 'Technology Director',
    specialty: 'AI & Automation',
    imageUrl: placeholderAvatar,
  },
  {
    name: 'Elena Petrov',
    role: 'Legal Translation Lead',
    specialty: 'Contract Localization',
    imageUrl: placeholderAvatar,
  },
  {
    name: 'David Park',
    role: 'Creative Director',
    specialty: 'Brand Localization',
    imageUrl: placeholderAvatar,
  },
];

function TeamMemberCard({ member, index }: { member: TeamMember; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <motion.img
            src={member.imageUrl}
            alt={member.name}
            className="w-full h-full object-cover filter grayscale"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
            style={{
              filter: 'grayscale(100%)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = 'grayscale(0%)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = 'grayscale(100%)';
            }}
          />
          
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(11, 11, 12, 0.9) 100%)',
            }}
          />

          {/* Social links - shown on hover */}
          <motion.div
            className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="w-8 h-8 rounded-full bg-[#00F5FF]/20 backdrop-blur-sm flex items-center justify-center"
            >
              <Linkedin size={16} className="text-[#00F5FF]" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="w-8 h-8 rounded-full bg-[#00F5FF]/20 backdrop-blur-sm flex items-center justify-center"
            >
              <Mail size={16} className="text-[#00F5FF]" />
            </motion.button>
          </motion.div>
        </div>

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Clash Display', sans-serif" }}>
            {member.name}
          </h3>
          <p className="text-[#00F5FF] text-sm mb-1">{member.role}</p>
          <p className="text-white/60 text-sm">{member.specialty}</p>
        </div>

        {/* Accent border */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{
            border: '2px solid rgba(0, 245, 255, 0.5)',
            borderRadius: '1rem',
          }}
        />
      </div>
    </motion.div>
  );
}

export function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="py-24 px-6">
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
            Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">Minds</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Industry veterans and innovators driving the future of localization
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <TeamMemberCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
