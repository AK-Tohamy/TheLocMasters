import { motion } from "motion/react";

export function AboutPage() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl md:text-5xl font-semibold mb-6"
          style={{ fontFamily: "'Clash Display', sans-serif" }}
        >
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
            TheLocMasters
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-4"
        >
          Founded in 2001, TheLocMasters specializes in providing translation and localization
          solutions for a wide variety of industries. Our teams combine linguistic expertise with
          deep sector knowledge so your products, apps, and content feel native in every market.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-4"
        >
          We work with in‑house linguists and a global network of professional translators, editors,
          and proofreaders. Every project is handled by specialists translating only into their
          native language, following ISO 17100:2015 quality standards and multi‑step review
          workflows.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-4"
        >
          From technical documentation and marketing assets to legal contracts and multimedia,
          we ensure terminology consistency, cultural relevance, and clear communication. Our goal
          is simple: to make your international users feel like you built your product just for
          them.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="text-white/70 leading-relaxed"
        >
          Today, TheLocMasters supports clients on every continent with dedicated project
          management, secure workflows, and transparent reporting. Whether you are entering your
          first new market or scaling a global content operation, we are here as a long‑term
          localization partner.
        </motion.p>
      </div>
    </section>
  );
}

