import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import HeroCard from "./HeroCard";

export default function FloatingHeroCard() {
  const { scrollY } = useScroll();
  const [hideCard, setHideCard] = useState(false);

  // Detect when Contact section comes into view
  useEffect(() => {
    const handleScroll = () => {
      const contactSection = document.querySelector('#contact-section');
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        // Hide card when contact section is near viewport (400px buffer for smooth animation)
        setHideCard(rect.top < window.innerHeight + 400);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check immediately

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Card starts moving only AFTER hero
  const y = useTransform(scrollY, [0, 400], [0, -80]);

  return (
    <motion.div
      style={{ y }}
      initial={{ opacity: 1, scale: 1 }}
      animate={hideCard ? {
        opacity: 0,
        scale: 1.5,
        filter: "blur(20px)",
        y: -100
      } : {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        y: 0
      }}
      transition={{
        duration: 1,
        ease: [0.43, 0.13, 0.23, 0.96]
      }}
      className="
        fixed
        top-[140px]
        left-[6%]
        z-40
        hidden md:block
      "
    >
      <HeroCard />
    </motion.div>
  );
}