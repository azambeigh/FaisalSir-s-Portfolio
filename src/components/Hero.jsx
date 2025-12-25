import React, { useState, useEffect } from 'react';
import HeroCard from '../components/HeroCard';
import FloatingLines from './Threads';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      id="home"
      className="min-h-screen bg-black text-white overflow-x-hidden scroll-mt-32 pt-28 md:pt-24 lg:pt-24 relative"
    >
      {/* ===== FloatingLines Background ===== */}
      <div className="absolute inset-0 z-0">
        <FloatingLines
          enabledWaves={['top', 'middle', 'bottom']}
          lineCount={[10, 15, 20]}
          lineDistance={[8, 6, 4]}
          bendRadius={5.0}
          bendStrength={-0.5}
          interactive={true}
          parallax={true}
        />
      </div>

      {/* HERO CONTENT */}
      <div className="h-full flex items-center px-10 relative z-10">
        <div className="max-w-7xl w-full flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* LEFT SIDE — EMPTY SPACE */}
          <div className="hidden md:block w-5/12 shrink-0 order-2 md:order-1"></div>

          {/* RIGHT SIDE — TEXT */}
          <div className="w-full md:w-7/12 order-1 md:order-2">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
              <span className="bg-linear-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                FAISAL
              </span>{' '}
              <span className="bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                QUTBEE
              </span>
            </h1>

            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                <span className="text-white font-medium">
                  TECH SAVVY ENTREPRENEUR | BUSINESS STRATEGIST | AI VISIONARY
                </span>
              </p>

              <p>
                I am a Dubai-based Entrepreneur and Business Strategist focused
                on AI, Technology, Healthcare, and Longevity: core pillars shaping the future of business and human well-being.
              </p>

              <p>
                With investments across the UAE and experience spanning multinationals, private enterprises, and government entities, I've contributed to the Digital Dubai initiative that made the city the world's first paperless hub, and have been involved in large-scale government projects in Abu Dhabi.
              </p>

              <p className="text-gray-400 italic">
                "Real impact happens when vision quietly becomes reality."
              </p>
            </div>

            {/* ✅ CENTER BUTTON */}
            <div className="mt-12 flex justify-start md:justify-start">
              <div className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium">
                <span className="text-xl bg-linear-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">✦</span>
                <span>Survey</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}