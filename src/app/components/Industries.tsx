import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Stethoscope, Plane, Code2, Megaphone, Flag, ChevronLeft, ChevronRight } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface Industry {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

const industries: Industry[] = [
  {
    title: 'Medical Translation',
    description:
      'We have supported hundreds of healthcare organizations including pharmaceutical companies, medical device manufacturers, and hospitals.',
    icon: <Stethoscope size={32} />,
    image: '',
  },
  {
    title: 'Tourism Translation',
    description:
      'Our Team has been working with many international Airports, travel agencies, and hospitality brands to deliver authentic experiences.',
    icon: <Plane size={32} />,
    image: '',
  },
  {
    title: 'Software Translation',
    description:
      'Our Software Localization experts use high-tech specialist tools to adapt UI/UX, documentation, and code for global markets.',
    icon: <Code2 size={32} />,
    image: '',
  },
  {
    title: 'Marketing Translation',
    description:
      'It takes a lot of time and effort to create your unique marketing, transcreate campaigns that resonate across cultures while maintaining brand voice.',
    icon: <Megaphone size={32} />,
    image: '',
  },
  {
    title: 'Government Translation',
    description:
      'We have an expert team that has Native Professional translators with security clearance for diplomatic, legal, and administrative documents.',
    icon: <Flag size={32} />,
    image: '',
  },
];

const IndustryCard = React.memo(function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <div className="px-3">
      <motion.div
        className="relative group rounded-2xl overflow-hidden h-[400px]"
        style={{
          background: 'rgba(26, 26, 28, 0.5)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(0, 245, 255, 0.1)',
        }}
        whileHover={{
          scale: 1.02,
          borderColor: 'rgba(0, 245, 255, 0.4)',
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Image Background */}
        <div className="absolute inset-0">
          <img
            src={industry.image}
            alt={industry.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-300"
            onError={(e) => {
              // Fallback to a gradient if image fails to load
              const target = e.currentTarget;
              target.style.display = 'none';
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(11, 11, 12, 0.4) 0%, rgba(11, 11, 12, 0.9) 100%)',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col justify-end p-6 z-10">
          <div className="text-[#00F5FF] mb-4 transform group-hover:scale-110 transition-transform duration-300">
            {industry.icon}
          </div>
          <h3
            className="text-2xl mb-3 text-white"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            {industry.title}
          </h3>
          <p className="text-white/70 text-sm leading-relaxed">
            {industry.description}
          </p>

          {/* Gradient overlay on hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)',
            }}
          />
        </div>
      </motion.div>
    </div>
  );
});

function CustomArrow({
  onClick,
  direction,
}: {
  onClick?: () => void;
  direction: 'left' | 'right';
}) {
  return (
    <button
      onClick={onClick}
      className="absolute top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
      style={{
        [direction === 'left' ? 'left' : 'right']: '-24px',
        background: 'rgba(0, 245, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0, 245, 255, 0.2)',
      }}
      aria-label={`${direction === 'left' ? 'Previous' : 'Next'} slide`}
    >
      {direction === 'left' ? (
        <ChevronLeft className="text-[#00F5FF]" size={24} />
      ) : (
        <ChevronRight className="text-[#00F5FF]" size={24} />
      )}
    </button>
  );
}

export function Industries() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    prevArrow: <CustomArrow direction="left" />,
    nextArrow: <CustomArrow direction="right" />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
    customPaging: () => (
      <div
        className="w-2 h-2 rounded-full mx-1 transition-all"
        style={{
          background: 'rgba(0, 245, 255, 0.3)',
        }}
      />
    ),
    dotsClass: 'slick-dots !flex !items-center !justify-center !gap-2 !mt-8',
  };

  return (
    <section id="industries" className="py-24 px-6 relative overflow-hidden">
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
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
              Industries
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Deep expertise across sectors where precision matters most
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Slider {...settings}>
            {industries.map((industry, index) => (
              <IndustryCard key={index} industry={industry} />
            ))}
          </Slider>
        </motion.div>
      </div>

      {/* Background gradient accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(0, 245, 255, 0.15), transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
    </section>
  );
}
