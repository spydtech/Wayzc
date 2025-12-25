// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay, FiTrendingUp, FiShield, FiGlobe } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="px-4 sm:px-6 md:px-8 py-12 md:py-20" id="home">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl shadow-[#07366b]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#07366b] mb-6"
              >
                Redefining the{' '}
                <span className="bg-gradient-to-r from-[#07366b] to-[#1b8ebf] bg-clip-text text-transparent">
                  Delhi-Gujarat Corridor
                </span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-[#07366b]/80 mb-8 leading-relaxed"
              >
                Transforming the corridor into a decentralized bespoke polyhybrid market with economic viability through innovative infrastructure solutions.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4 mb-8"
              >
                <button className="group bg-gradient-to-r from-[#07366b] to-[#1b8ebf] text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-[#1b8ebf]/40 transition-all duration-300 transform hover:-translate-y-1">
                  Explore Solutions
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group border-2 border-[#1b8ebf] text-[#07366b] px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-[#1b8ebf]/10 transition-all duration-300">
                  <FiPlay className="group-hover:scale-110 transition-transform" />
                  Watch Demo
                </button>
              </motion.div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: "100%", label: "Sustainable", icon: <FiGlobe /> },
                  { value: "24/7", label: "Operations", icon: <FiTrendingUp /> },
                  { value: "Zero", label: "Emission", icon: <FiShield /> },
                  { value: "Auto", label: "Systems", icon: <FiArrowRight /> }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="backdrop-blur-sm bg-white/50 border border-blue-100 rounded-xl p-3 text-center"
                  >
                    <div className="text-[#07366b] text-2xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-[#07366b]/70">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative"
            >
              <div className="backdrop-blur-lg bg-gradient-to-br from-white/80 to-blue-50/80 p-6 rounded-2xl border-2 border-white/50 shadow-xl">
                <h3 className="text-xl font-bold text-[#07366b] mb-4 flex items-center gap-2">
                  <div className="w-2 h-8 bg-gradient-to-b from-[#07366b] to-[#1b8ebf] rounded-full"></div>
                  Core Innovations
                </h3>
                <ul className="space-y-4">
                  {[
                    "Powair Micro Stations",
                    "Autonomous Suborbital Systems",
                    "Bi-Autonomous Cities",
                    "Digital Intra Currency",
                    "EV Networks",
                    "Blockchain Infrastructure"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 group">
                      <div className="w-2 h-2 bg-[#1b8ebf] rounded-full group-hover:scale-150 transition-transform"></div>
                      <span className="text-[#07366b] group-hover:text-[#1b8ebf] transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 pt-6 border-t border-blue-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-[#07366b]/60">Current Projects</div>
                      <div className="text-lg font-bold text-[#07366b]">12 Active</div>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#07366b]/20 to-[#1b8ebf]/20 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#07366b] to-[#1b8ebf] flex items-center justify-center text-white font-bold">
                        85%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-gradient-to-r from-[#1b8ebf]/20 to-transparent backdrop-blur-sm border border-white/30"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-gradient-to-r from-[#07366b]/20 to-transparent backdrop-blur-sm border border-white/30"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;