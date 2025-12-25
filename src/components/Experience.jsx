import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useLayoutEffect, useState } from "react";

export default function ExperienceSection() {
  const wrapperRef = useRef(null);

  const expCardsRef = useRef(null);
  const memCardsRef = useRef(null);
  const eduCardsRef = useRef(null);
  const skillCardsRef = useRef(null);

  const [expWidth, setExpWidth] = useState(0);
  const [memWidth, setMemWidth] = useState(0);
  const [eduWidth, setEduWidth] = useState(0);
  const [skillWidth, setSkillWidth] = useState(0);

  // ONE scroll controller
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });

  // Measure widths
  const measure = (ref, setter) => {
    if (!ref.current) return;
    const container = ref.current.parentElement;
    setter(ref.current.scrollWidth - container.clientWidth);
  };

  useLayoutEffect(() => {
    const calc = () => {
      measure(expCardsRef, setExpWidth);
      measure(memCardsRef, setMemWidth);
      measure(eduCardsRef, setEduWidth);
      measure(skillCardsRef, setSkillWidth);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  // Split scroll into phases
  const expX = useTransform(scrollYProgress, [0, 0.25], [0, -expWidth]);
  const memX = useTransform(scrollYProgress, [0.25, 0.5], [0, -memWidth]);
  const eduX = useTransform(scrollYProgress, [0.5, 0.75], [0, -eduWidth]);
  const skillX = useTransform(scrollYProgress, [0.75, 1], [0, -skillWidth]);

  return (
    <>
      {/* HORIZONTAL SCROLL WRAPPER */}
      <section ref={wrapperRef} 
      id="Experience"
       className="relative bg-black text-white scroll-mt-32 pt-32">

        {/* EXPERIENCE */}
        <StickySection 
          title="JOURNEY"
          scrollHeight="400vh"
          heading={
            <>
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                Leadership Across
              </span>{" "}
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Institutions
              </span>
            </>
          }
          description="Leading high-impact technology initiatives across government, enterprise, and fast-scaling organizations."
        >
          <motion.div ref={expCardsRef} style={{ x: expX }} className="flex gap-6">
            <ExperienceCard year="2024 — Present" role="CEO / CTO" company="Qutbee Technologies" />
            <ExperienceCard year="2023" role="TechOps Specialist" company="Abu Dhabi Investment Authority" />
            <ExperienceCard year="2021 — 2022" role="Lead Engineer" company="Digital Dubai" />
            <ExperienceCard year="2019 — 2021" role="Senior Engineer" company="Navisite" />
            <Spacer />
          </motion.div>
        </StickySection>

        {/* MEMBERSHIP */}
        <StickySection 
          title="MEMBERSHIP"
          scrollHeight="500vh"
          heading={
            <>
              <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Global Network
              </span>{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-teal-500 bg-clip-text text-transparent">
                & Affiliations
              </span>
            </>
          }
          description="Active member of global communities driving AI innovation, youth leadership, and wellness initiatives."
        >
          <motion.div ref={memCardsRef} style={{ x: memX }} className="flex gap-6">
            <ExperienceCard year="Present" role="Member" company="Young Leaders AI Community – Abu Dhabi" />
            <ExperienceCard year="Present" role="Member" company="AI for Good – Abu Dhabi" />
            <ExperienceCard year="Present" role="Youth Leader" company="Euroweek Foundation - Poland" />
            <ExperienceCard year="Present" role="Member" company="Longevity and Wellness Center - Dubai" />
            <Spacer />
          </motion.div>
        </StickySection>

        {/* EDUCATION */}
        <StickySection 
          title="EDUCATION"
          scrollHeight="350vh"
          heading={
            <>
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                Academic
              </span>{" "}
              <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                Background
              </span>
            </>
          }
          description="Building a strong foundation through continuous learning and academic excellence."
        >
          <motion.div ref={eduCardsRef} style={{ x: eduX }} className="flex gap-6">
            <ExperienceCard year="Present" role="Corporate Strategies" company="University of London" />
            <ExperienceCard year="Completed" role="MSc Information Technologies" company="State University - BGSBU" />
            <ExperienceCard year="Completed" role="Bachelor's of Computer Applications" company="University of Kashmir" />
            <Spacer />
          </motion.div>
        </StickySection>

        {/* SKILLS */}
        <StickySection 
          title="EXPERTISE"
          scrollHeight="600vh"
          heading={
            <>
              <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                Core Skills
              </span>{" "}
              <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
                & Capabilities
              </span>
            </>
          }
          description="Diverse expertise spanning technology leadership, business strategy, and emerging tech innovation."
        >
          <motion.div ref={skillCardsRef} style={{ x: skillX }} className="flex gap-6">
            <SkillCard title="Business Development & Strategic Partnerships" />
            <SkillCard title="Market Expansion (UAE & Middle East)" />
            <SkillCard title="AI-Driven Business Intelligence" />
            <SkillCard title="Cybersecurity Awareness & Risk Management" />
            <SkillCard title="Cloud Infrastructure & Digital Ecosystems" />
            <SkillCard title="Data Analysis & Predictive Insights" />
            <SkillCard title="Healthcare Technology & Longevity Solutions" />
            <SkillCard title="Artificial Intelligence" />
            <SkillCard title="Digital Transformation" />
            <SkillCard title="Visionary Leadership & Growth Strategy" />
            <SkillCard title="Project Management" />
            <SkillCard title="Service Delivery" />
            <SkillCard title="Technology Integration & Cloud Solutions" />
            <Spacer />
          </motion.div>
        </StickySection>

      </section>
    </>
  );
}

/* ------------------ HELPERS ------------------ */

function StickySection({ title, heading, description, children , scrollHeight = "200vh" }) {
  return (
    <section className="relative" style={{ height: scrollHeight }}>
      <div className="sticky top-0 h-screen flex items-center">
        <div className="hidden md:block w-[42.5%]" />
        <div className="w-full md:w-1/2 px-8 md:px-14 overflow-hidden">
          <span className="block text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
            {title}
          </span>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight max-w-md">
            {heading}
          </h2>
          
          <p className="text-gray-300 max-w-md mb-12">
            {description}
          </p>
          
          {children}
        </div>
      </div>
    </section>
  );
}

function Spacer() {
  return <div className="min-w-[260px]" />;
}

function ExperienceCard({ year, role, company }) {
  return (
    <motion.div
      whileHover={{ y: -30, scale: 1.06 }}
      transition={{ type: "spring", stiffness: 220 }}
      className="min-w-[260px] h-[190px] rounded-3xl bg-neutral-900 border border-neutral-800 p-6 shadow-xl hover:border-emerald-500/40"
    >
      <span className="text-sm text-orange-400">{year}</span>
      <h3 className="text-lg font-semibold mt-2">{role}</h3>
      <p className="text-gray-400 text-sm mt-2">{company}</p>
    </motion.div>
  );
}

function SkillCard({ title }) {
  return (
    <motion.div
      whileHover={{ y: -30, scale: 1.06 }}
      transition={{ type: "spring", stiffness: 220 }}
      className="min-w-[260px] h-[190px] rounded-3xl bg-neutral-900 border border-neutral-800 p-6 shadow-xl hover:border-emerald-500/40 flex items-center justify-center"
    >
      <h3 className="text-base font-semibold text-center leading-snug">{title}</h3>
    </motion.div>
  );
}