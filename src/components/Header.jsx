import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Header() {
  const [activeTab, setActiveTab] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'impact', label: 'Strategic' },
    { id: 'Experience', label: 'Journey' },
    { id: 'contact-section', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
  };

  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 300], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.85]);

  return (
    <>
      {/* Desktop Navbar - moves with scroll */}
      <motion.div
        className="hidden md:flex justify-center fixed top-0 w-full z-50"
        style={{ x, opacity }}
      >
        <nav className="bg-zinc-900 rounded-full mt-2 px-2 py-2 shadow-lg">
          <ul className="flex items-center gap-12">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`px-6 py-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </motion.div>

      {/* Hamburger icon fixed on right */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden fixed top-5 right-5 text-white z-50"
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden fixed top-16 right-4 w-56 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl z-40">
          <ul className="flex flex-col gap-2 p-3">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'text-white/80 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}