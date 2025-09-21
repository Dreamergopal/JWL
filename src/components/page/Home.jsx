import React from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const springTransition = {
  type: "spring",
  stiffness: 200,
  damping: 20,
};

function Home() {
  const navigate = useNavigate();

  const venturesRef = useRef(null);
  const venturesInView = useInView(venturesRef, { once: true, amount: 0.3 });

  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { ...springTransition, duration: 0.7 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { ...springTransition, duration: 1.2 },
    },
    // Interactive hover state
    hover: {
      scale: 1.05,
      rotate: 2,
      boxShadow: "0 10px 20px rgba(0, 0, 0, 0.4)",
      transition: springTransition,
    },
    // Interactive tap state
    tap: {
      scale: 0.95,
      rotate: -1,
    },
  };

  const processArrowVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    show: {
      opacity: 1,
      pathLength: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  };

  const ventures = [
    {
      name: "Jetweb",
      description:
        "Crafting immersive digital experiences and powerful web solutions (SaaS, LesS).",
    },
    {
      name: "MobX",
      description:
        "Building robust, scalable, and secure backend systems for modern apps.",
    },
    {
      name: "ZoneX",
      description:
        "Creating stunning, user-centric interfaces and brand identities.",
    },
    {
      name: "Threaded AI",
      description:
        "Harnessing the power of data to fuel business intelligence and growth.",
    },
  ];

  const processSteps = [
    { title: "Ideation", icon: "💡", description: "Concept & Strategy" },
    { title: "Development", icon: "💻", description: "Build & Refine" },
    { title: "Deployment", icon: "🚀", description: "Launch & Integrate" },
  ];

  return (
    <div className="bg-zinc-950 text-gray-100 font-sans min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-br from-[#0A0A2A] to-[#0A3D91] text-center px-6 flex flex-col justify-center">
        {/* Animated background circles for a futuristic look */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="w-96 h-96 bg-[#FFD300] rounded-full mix-blend-multiply filter blur-3xl opacity-30 absolute top-0 left-1/4 animate-blob-1"></div>
          <div className="w-96 h-96 bg-[#1E90FF] rounded-full mix-blend-multiply filter blur-3xl opacity-30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-blob-2"></div>
          <div className="w-96 h-96 bg-[#FF00FF] rounded-full mix-blend-multiply filter blur-3xl opacity-30 absolute top-1/2 left-3/4 animate-blob-3"></div>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={containerVariants}
          className="relative z-10"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-extrabold mb-6 animated-heading"
          >
            JetWeb Labs: A Digital Ecosystem
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10"
          >
            JetWeb Labs, a digital conglomerate of four dynamic ventures,
            driving innovation and transformation across industries.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-4"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 15px rgba(255, 211, 0, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={springTransition}
              className="font-bold py-3 px-8 rounded-full shadow-lg transform text-white bg-[#FFD300] hover:bg-[#FFC000]"
              onClick={() => navigate("/about")}
            >
              Explore our ventures
            </motion.button>
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 15px rgba(255, 255, 255, 0.2)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={springTransition}
              className="border-2 border-white font-bold py-3 px-8 rounded-full shadow-lg transform text-white"
              onClick={() => navigate("/contact")}
            >
              Connect with us
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      <section
        ref={venturesRef}
        className="py-20 px-6 bg-zinc-900 text-gray-100 text-center relative overflow-hidden"
      >
        {/* Section title with animation */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={venturesInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold mb-10 text-[#FFD300]"
        >
          Our Dynamic Ventures
        </motion.h2>

        <motion.div
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={venturesInView ? "show" : "hidden"}
        >
          {ventures.map((venture, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              whileTap="tap"
              className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center cursor-pointer"
            >
              <div className="w-16 h-16 mb-4 rounded-full bg-[#FFD300] flex items-center justify-center text-3xl font-bold text-gray-900">
                {venture.name.charAt(0)}
              </div>
              <h3 className="text-xl font-bold mb-2">{venture.name}</h3>
              <p className="text-gray-400">{venture.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section
        ref={processRef}
        className="py-20 px-6 bg-gradient-to-br from-[#0A0A2A] to-[#0A3D91] text-[#E0E0E0] text-center relative overflow-hidden"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={processInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold mb-12 text-[#1E90FF]"
        >
          Our Innovation Process
        </motion.h2>
        <div className="max-w-5xl mx-auto p-8 rounded-xl bg-gray-900 shadow-2xl">
          <motion.div
            initial="hidden"
            animate={processInView ? "show" : "hidden"}
            variants={containerVariants}
            className="flex flex-col md:flex-row items-center justify-between"
          >
            {processSteps.map((step, index) => (
              <React.Fragment key={index}>
                <motion.div variants={itemVariants} className="text-center p-4">
                  <span className="block text-4xl mb-2">{step.icon}</span>
                  <h4 className="font-bold text-lg text-white">{step.title}</h4>
                  <p className="text-sm text-gray-400">{step.description}</p>
                </motion.div>
                
                {index < processSteps.length - 1 && (
                  <motion.div
                    variants={itemVariants}
                    className="my-4 md:my-0 md:mx-4"
                  >
                    <svg
                      width="100"
                      height="24"
                      viewBox="0 0 100 24"
                      className="transform rotate-90 md:rotate-0"
                    >
                      <motion.path
                        d="M5 12h80M85 7l10 5-10 5"
                        stroke="#FFD300"
                        strokeWidth="2"
                        fill="none"
                        variants={processArrowVariants}
                      />
                    </svg>
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;
