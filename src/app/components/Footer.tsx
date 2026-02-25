import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

const Logo = () => (
  <svg width="200" height="48" viewBox="0 0 200 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="32" fill="#00F5FF" style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '24px', fontWeight: '700' }}>
      TheLocMasters
    </text>
  </svg>
);

export function Footer() {
  const footerLinks = {
    Services: ['Translation', 'Localization', 'DTP Services', 'Subtitling', 'Voice Over'],
    Industries: ['Medical', 'Legal', 'Technology', 'E-commerce', 'Gaming'],
    Company: ['About Us', 'Careers', 'Blog', 'Case Studies', 'Contact'],
  };

  return (
    <footer id="contact" className="relative border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="h-12 mb-4">
              <Logo />
            </div>
            <p className="text-white/70 mb-6 max-w-sm">
              Precision-engineered localization for the world's most ambitious brands. Established 2001.
            </p>
            <div className="space-y-3">
              <a href="mailto:info@thelocmasters.com" className="flex items-center gap-2 text-white/70 hover:text-[#00F5FF] transition-colors">
                <Mail size={16} />
                <span className="text-sm">info@thelocmasters.com</span>
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-2 text-white/70 hover:text-[#00F5FF] transition-colors">
                <Phone size={16} />
                <span className="text-sm">+1 (234) 567-890</span>
              </a>
              <div className="flex items-center gap-2 text-white/70">
                <MapPin size={16} />
                <span className="text-sm">Cairo, Egypt | Global Operations</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4" style={{ fontFamily: "'Clash Display', sans-serif" }}>
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/70 hover:text-[#00F5FF] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-white/60">
            © 2025 TheLocMasters. All rights reserved. | ISO 17100:2015 Certified
          </p>

          <div className="flex items-center gap-4">
            <motion.a
              href="#"
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-8 h-8 rounded-full bg-[#00F5FF]/10 flex items-center justify-center hover:bg-[#00F5FF]/20 transition-colors"
            >
              <Linkedin size={16} className="text-[#00F5FF]" />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-8 h-8 rounded-full bg-[#00F5FF]/10 flex items-center justify-center hover:bg-[#00F5FF]/20 transition-colors"
            >
              <Twitter size={16} className="text-[#00F5FF]" />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-8 h-8 rounded-full bg-[#00F5FF]/10 flex items-center justify-center hover:bg-[#00F5FF]/20 transition-colors"
            >
              <Facebook size={16} className="text-[#00F5FF]" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 100%, rgba(0, 245, 255, 0.05), transparent 70%)',
        }}
      />
    </footer>
  );
}