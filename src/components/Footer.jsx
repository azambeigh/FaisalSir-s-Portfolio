import { useEffect, useRef, useState } from "react";
import { FaLinkedin, FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const footerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  const iconStyle = {
    transition: 'all 0.4s ease',
    cursor: 'pointer',
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.4)';
    e.currentTarget.style.color = '#f97316'; // orange
    e.currentTarget.style.textShadow = '0 0 15px rgba(249, 115, 22, 0.8)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = '';
    e.currentTarget.style.color = '';
    e.currentTarget.style.textShadow = '';
  };

  return (
    <footer
      ref={footerRef}
      className={`w-full bg-black text-gray-400 relative overflow-hidden transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Animated Gradient Top Divider */}
      <div className="h-1 w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 animate-gradient" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row items-center md:justify-between gap-8 animate-fadeInUp">
        {/* Brand & Tagline */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-2xl font-bold uppercase bg-linear-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent tracking-widest">
            Faisal Qutbee
          </h2>
          <p className="text-sm text-gray-400">Innovator | Strategist | Tech Enthusiast</p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6">
          {[
            { icon: <FaLinkedin size={24} />, link: "https://www.linkedin.com/in/ifaisalrafiq/" },
            { icon: <FaInstagram size={24} />, link: "https://www.instagram.com/faisalqutbee/" },
            { icon: <FaFacebook size={24} />, link: "https://facebook.com" },
            { icon: <FaWhatsapp size={24} />, link: "#" },
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              style={iconStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              aria-label="Social Link"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Decorative Floating Circles */}
      <div className="absolute top-10 left-0 w-20 h-20 bg-purple-500 rounded-full opacity-20 animate-pulseSlow" />
      <div className="absolute bottom-10 right-0 w-24 h-24 bg-pink-500 rounded-full opacity-15 animate-pulseFast" />

      {/* Footer Bottom Text */}
      <div className="mt-8 text-center text-xs text-gray-500 opacity-70 hover:opacity-100 transition-opacity duration-500">
        © {new Date().getFullYear()} All rights reserved
      </div>

      {/* Custom CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 100% 50%;
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.3;
          }
        }

        @keyframes pulseFast {
          0%, 100% {
            transform: scale(1);
            opacity: 0.15;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.25;
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease forwards;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradientShift 15s linear infinite;
        }

        .animate-pulseSlow {
          animation: pulseSlow 4s infinite;
        }

        .animate-pulseFast {
          animation: pulseFast 2s infinite;
        }
      `}</style>
    </footer>
  );
}