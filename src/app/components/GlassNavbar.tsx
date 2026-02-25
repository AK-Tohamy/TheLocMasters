import React, { useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";

type GlassNavbarProps = {
  currentPath: string;
  onNavigate: (path: string) => void;
};

const Logo = React.memo(() => (
  <svg width="160" height="40" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="28" fill="#00F5FF" style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '20px', fontWeight: '700' }}>
      TheLocMasters
    </text>
  </svg>
));
Logo.displayName = "Logo";

// Move constants outside component to prevent recreation on every render
const LANGUAGES = ["EN", "ع", "中"] as const;

const NAV_LINKS = [
  { name: "Home", to: "/" },
  { name: "Services", to: "/services" },
  { name: "Languages", to: "/languages" },
  { name: "Why Us", to: "/why-us" },
  { name: "About", to: "/about" },
  { name: "Industry", to: "/industry" },
  { name: "Contact", to: "/contact" },
] as const;

export function GlassNavbar({ currentPath, onNavigate }: GlassNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<typeof LANGUAGES[number]>("EN");

  const cycleLang = React.useCallback(() => {
    const currentIndex = LANGUAGES.indexOf(currentLang);
    const nextIndex = (currentIndex + 1) % LANGUAGES.length;
    setCurrentLang(LANGUAGES[nextIndex]);
  }, [currentLang]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-7xl"
    >
      <div
        className="relative px-6 py-4 rounded-2xl"
        style={{
          background: 'rgba(26, 26, 28, 0.7)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 245, 255, 0.1)',
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = currentPath === link.to;
              return (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => onNavigate(link.to)}
                  className="relative group text-white/80 hover:text-[#00F5FF] transition-colors"
                >
                  <span className={isActive ? "text-[#00F5FF]" : ""}>{link.name}</span>
                  <span
                    className="absolute -bottom-1 left-0 h-0.5 bg-[#00F5FF] transition-all duration-300"
                    style={{ width: isActive ? "100%" : "0%" }}
                  />
                </button>
              );
            })}
          </div>

          {/* Language Toggle & Mobile Menu */}
          <div className="flex items-center gap-4">
            <motion.button
              onClick={cycleLang}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(0, 245, 255, 0.1)",
                border: "1px solid rgba(0, 245, 255, 0.3)",
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-[#00F5FF] font-semibold">{currentLang}</span>
            </motion.button>

            <button
              className="lg:hidden text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pt-4 border-t border-white/10"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPath === link.to;
              return (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => {
                    onNavigate(link.to);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left py-2 text-white/80 hover:text-[#00F5FF] transition-colors ${
                    isActive ? "text-[#00F5FF]" : ""
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}