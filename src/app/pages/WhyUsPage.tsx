import { motion } from "motion/react";
import { ShieldCheck, Clock, Users, Award } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality You Can Trust",
    body: "Every translation passes through translation, editing, and proofreading by native linguists with subject‑matter expertise. ISO‑aligned workflows keep terminology consistent and risk low.",
  },
  {
    icon: Users,
    title: "Specialized Teams",
    body: "We build dedicated project teams around your industry: medical, legal, technical, marketing, and more. You always work with translators who understand your field, not generalists.",
  },
  {
    icon: Clock,
    title: "On‑Time, Every Time",
    body: "Smart scheduling, CAT tools, and translation memories help us deliver urgent projects quickly without sacrificing accuracy, even across dozens of languages at once.",
  },
  {
    icon: Award,
    title: "Long‑Term Partnership",
    body: "We grow with you—maintaining style guides, glossaries, and brand memories so every new release feels familiar to your customers, wherever they are.",
  },
];

export function WhyUsPage() {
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
          Why{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
            Choose Us
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-10"
        >
          When your brand speaks in multiple languages, every word becomes part of your reputation.
          We combine experienced linguists, modern tooling, and thoughtful project management to
          keep that reputation safe.
        </motion.p>

        <div className="grid gap-6 md:grid-cols-2">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + index * 0.05, duration: 0.4 }}
              className="relative p-6 rounded-2xl"
              style={{
                background: "rgba(26, 26, 28, 0.7)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(0, 245, 255, 0.12)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="mt-1 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(0, 245, 255, 0.14)",
                    border: "1px solid rgba(0, 245, 255, 0.3)",
                  }}
                >
                  <reason.icon size={20} className="text-[#00F5FF]" />
                </div>
                <div>
                  <h2
                    className="text-xl mb-2"
                    style={{ fontFamily: "'Clash Display', sans-serif" }}
                  >
                    {reason.title}
                  </h2>
                  <p className="text-sm md:text-base text-white/70 leading-relaxed">
                    {reason.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

