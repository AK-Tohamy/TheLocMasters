import { motion } from "motion/react";

const sectors = [
  "Automotive Translation Services",
  "Medical & Pharmaceutical Translation Services",
  "Software & IT Translation Services",
  "Telecommunications Translation Services",
  "Financial & Banking Translation Services",
  "Legal & Contract Translation Services",
  "Marketing & Advertising Translation Services",
  "E‑learning & Training Translation Services",
  "Media & Entertainment Translation Services",
  "Government & Public Sector Translation Services",
];

export function IndustryPage() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl md:text-5xl font-semibold mb-6 text-center md:text-left"
          style={{ fontFamily: "'Clash Display', sans-serif" }}
        >
          Translation{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
            Industries
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-8"
        >
          TheLocMasters provides translation and localization projects across most major industries.
          Our linguists combine language mastery with practical domain knowledge so documentation,
          software, and marketing materials read naturally and accurately in every market.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-8"
        >
          Whether you publish regulatory paperwork, technical documentation, or creative campaigns,
          we help ensure your message survives the journey from source language to target language
          without losing intent or precision.
        </motion.p>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="grid gap-3 md:grid-cols-2"
        >
          {sectors.map((sector) => (
            <li
              key={sector}
              className="flex items-start gap-2 rounded-xl px-4 py-3"
              style={{
                background: "rgba(26, 26, 28, 0.7)",
                border: "1px solid rgba(0, 245, 255, 0.12)",
              }}
            >
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#00F5FF]" />
              <span className="text-sm md:text-base text-white/80 leading-relaxed">
                {sector}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

