// src/components/MainHero.jsx
import React from "react";
import { motion } from "framer-motion";
import phoneImg from "../assets/pexels-lucaspezeta-2121065.jpg";

const floatAnimation = {
  animate: {
    y: [0, -12, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const MainHero = () => {
  return (
    <section className="relative overflow-hidden py-16 px-6 md:px-12 text-center">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Launching Soon Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="inline-block mb-6 px-6 py-2 rounded-full 
        bg-gradient-to-r from-emerald-800/40 to-teal-800/40 
        border border-emerald-600/30"
      >
        <motion.span
          className="text-emerald-300 text-sm font-semibold tracking-widest uppercase"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Launching Soon
        </motion.span>
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold mb-6"
      >
        India’s First{" "}
        <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
          Digital Yoga App
        </span>
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-3xl mx-auto text-lg md:text-xl text-slate-300 mb-12"
      >
        Ancient yoga wisdom meets modern technology.  
        Practice anytime, anywhere with guided sessions by expert masters.
      </motion.p>

      {/* App Image */}
      <motion.div
        className="flex justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.img
          src={phoneImg}
          alt="Yoga App Preview"
          className="w-[240px] md:w-[320px] drop-shadow-2xl rounded-3xl"
          variants={floatAnimation}
          animate="animate"
        />
      </motion.div>
    </section>
  );
};

export default MainHero;
