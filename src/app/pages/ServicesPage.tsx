import { motion } from "motion/react";
import { Globe2, FileText, Subtitles, MicVocal, LayoutTemplate } from "lucide-react";

const services = [
  {
    icon: Globe2,
    title: "Translation & Localization",
    body: "Marketing, legal, financial, and technical content adapted for local markets while keeping your brand voice intact.",
  },
  {
    icon: FileText,
    title: "Technical & Legal Translation",
    body: "User manuals, specifications, tenders, and contracts translated with strict terminology control and compliance in mind.",
  },
  {
    icon: Subtitles,
    title: "Subtitling & Captioning",
    body: "Broadcast‑ready subtitles, SDH captions, and on‑screen text localized for streaming platforms and corporate media.",
  },
  {
    icon: MicVocal,
    title: "Voice Over & Dubbing",
    body: "Native voice talents, studio‑quality recording, and sync for e‑learning, commercials, and product explainers.",
  },
  {
    icon: LayoutTemplate,
    title: "Desktop Publishing (DTP)",
    body: "Multilingual layout in InDesign, QuarkXPress, and other tools so translated documents are ready for print or digital.",
  },
];

export function ServicesPage() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl md:text-5xl font-semibold mb-6 text-center md:text-left"
          style={{ fontFamily: "'Clash Display', sans-serif" }}
        >
          Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
            Services
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-10 max-w-3xl"
        >
          From single‑page certificates to enterprise‑scale content programs, TheLocMasters offers a
          complete set of services to move your products, documentation, and campaigns across
          borders.
        </motion.p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + index * 0.05, duration: 0.4 }}
              className="p-6 rounded-2xl flex flex-col"
              style={{
                background: "rgba(26, 26, 28, 0.7)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(0, 245, 255, 0.12)",
              }}
            >
              <div
                className="mb-4 w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(0, 245, 255, 0.14)",
                  border: "1px solid rgba(0, 245, 255, 0.3)",
                }}
              >
                <service.icon size={20} className="text-[#00F5FF]" />
              </div>
              <h2
                className="text-xl mb-2"
                style={{ fontFamily: "'Clash Display', sans-serif" }}
              >
                {service.title}
              </h2>
              <p className="text-sm md:text-base text-white/70 leading-relaxed flex-1">
                {service.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

