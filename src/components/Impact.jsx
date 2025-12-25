import { useRef } from "react";
import { motion } from "framer-motion";


export default function ImpactSection() {
  const sectionRef = useRef(null);

  const containerVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotate: -2 },
    show: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 150, damping: 20 } },
  };

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="relative min-h-screen bg-black text-white"
    >
      <div id="impact" className=" flex min-h-screen scroll-mt-32 pt-32">
        <div className="w-[52%] hidden md:block" />

        <div className="w-full md:w-[70%] px-8 md:px-16 py-20 flex flex-col justify-center">
          <div className="mb-12">
            <span className="block text-sm uppercase tracking-[0.25em] text-gray-400 mb-4">
              Strategic Focus
            </span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                How I Create
              </span>{" "}
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Impact
              </span>
            </h2>
            <p className="text-gray-300 text-lg max-w-xl mb-4">
              I work at the intersection of strategy, technology, and execution —
              helping organizations turn complex challenges into scalable,
              future-ready outcomes.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <ImpactCard
              title="AI & Digital Transformation"
              description="Designing intelligent systems that accelerate growth and efficiency."
              variants={cardVariants}
            />
            <ImpactCard
              title="Technology Strategy & Advisory"
              description="Aligning digital investments with long-term business vision."
              variants={cardVariants}
            />
            <ImpactCard
              title="Cloud & Cybersecurity"
              description="Building secure, resilient, and compliant infrastructures."
              variants={cardVariants}
            />
            <ImpactCard
              title="Startup & Enterprise Scaling"
              description="From early vision to execution and market leadership."
              variants={cardVariants}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ImpactCard({ title, description, variants }) {
  return (
    <motion.div
      className="h-[200px] rounded-2xl p-6 flex flex-col justify-between cursor-pointer
                 bg-gradient-to-r from-neutral-900 to-neutral-900 border border-neutral-800 shadow-xl
                 relative overflow-hidden"
      variants={variants}
      whileHover={{
        scale: 1.06,
        rotateX: 4,
        rotateY: 4,
        background: "linear-gradient(135deg, #FB923C, #EC4899, #8B5CF6)",
        transition: { duration: 0.6 },
      }}
      animate={{
        y: [0, -5, 0], // subtle floating animation
        transition: { yoyo: Infinity, duration: 3, ease: "easeInOut" },
      }}
    >
      <motion.h3
        className="text-lg font-bold text-white relative z-10"
        whileHover={{ y: -4, color: "#FFD700" }}
        transition={{ duration: 0.3 }}
      >
        {title}
      </motion.h3>
      <motion.p
        className="text-gray-400 text-sm leading-relaxed relative z-10"
        whileHover={{ opacity: 0.9, color: "#F0F0F0", y: -2 }}
        transition={{ duration: 0.3 }}
      >
        {description}
      </motion.p>

      {/* Decorative floating gradient overlay */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-0 rounded-2xl"
        whileHover={{ opacity: 0.15 }}
        transition={{ duration: 0.5 }}
        style={{ background: "radial-gradient(circle at 30% 30%, #FB923C, transparent 70%)" }}
      />
    </motion.div>
  );
}
