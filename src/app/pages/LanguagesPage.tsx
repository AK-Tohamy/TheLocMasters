import { motion } from "motion/react";

type LanguagePair = {
  from: string;
  to: string;
};

type LanguageGroup = {
  region: string;
  pairs: LanguagePair[];
};

const languageGroups: LanguageGroup[] = [
  {
    region: "African Languages",
    pairs: [
      { from: "English", to: "Amharic" },
      { from: "English", to: "Hausa" },
      { from: "English", to: "Igbo" },
      { from: "English", to: "Somali" },
      { from: "English", to: "Swahili" },
      { from: "English", to: "Tigrinya" },
      { from: "English", to: "Yoruba" },
      { from: "English", to: "Zulu" },
    ],
  },
  {
    region: "Middle East Languages",
    pairs: [
      { from: "English", to: "Arabic" },
      { from: "German", to: "Arabic" },
      { from: "French", to: "Arabic" },
      { from: "English", to: "Farsi" },
      { from: "English", to: "Hebrew" },
      { from: "English", to: "Kurdish (Sorani)" },
      { from: "English", to: "Turkish" },
    ],
  },
  {
    region: "European Languages",
    pairs: [
      { from: "English", to: "French" },
      { from: "English", to: "German" },
      { from: "English", to: "Italian" },
      { from: "English", to: "Spanish" },
      { from: "English", to: "Portuguese" },
      { from: "English", to: "Dutch" },
      { from: "English", to: "Polish" },
      { from: "English", to: "Russian" },
      { from: "English", to: "Ukrainian" },
    ],
  },
  {
    region: "Asian Languages",
    pairs: [
      { from: "English", to: "Chinese" },
      { from: "English", to: "Japanese" },
      { from: "English", to: "Korean" },
      { from: "English", to: "Hindi" },
      { from: "English", to: "Thai" },
      { from: "English", to: "Vietnamese" },
      { from: "English", to: "Malay" },
      { from: "English", to: "Indonesian" },
    ],
  },
];

export function LanguagesPage() {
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
          Languages{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
            We Cover
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-10 max-w-3xl"
        >
          TheLocMasters works with a wide network of native linguists so you can communicate across
          Africa, the Middle East, Europe, and Asia. Below is a sample of our most requested
          language pairs—additional languages are available on request.
        </motion.p>

        <div className="space-y-10">
          {languageGroups.map((group, index) => (
            <motion.div
              key={group.region}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + index * 0.05, duration: 0.4 }}
            >
              <h2
                className="text-2xl md:text-3xl mb-4"
                style={{ fontFamily: "'Clash Display', sans-serif" }}
              >
                {group.region}
              </h2>
              <div className="overflow-x-auto rounded-2xl">
                <table className="min-w-full text-sm md:text-base">
                  <thead>
                    <tr className="bg-[#151518] text-white/80">
                      <th className="px-4 py-3 text-left">Source</th>
                      <th className="px-4 py-3 text-center">Direction</th>
                      <th className="px-4 py-3 text-left">Target</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.pairs.map((pair) => (
                      <tr
                        key={`${group.region}-${pair.from}-${pair.to}`}
                        className="border-t border-white/10 odd:bg-white/5"
                      >
                        <td className="px-4 py-2 whitespace-nowrap text-white/80">
                          {pair.from}
                        </td>
                        <td className="px-4 py-2 text-center text-[#00F5FF]">⇄</td>
                        <td className="px-4 py-2 whitespace-nowrap text-white/80">
                          {pair.to}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

