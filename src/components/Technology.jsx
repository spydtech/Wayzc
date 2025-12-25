// src/components/Technology.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiGlobe, FiWifi, FiDatabase, FiZap, FiActivity, FiCloud, FiServer } from 'react-icons/fi';

const Technology = () => {
  const technologies = [
    {
      icon: <FiGlobe />,
      name: "Powair Suborbital Satellite",
      description: "Autonomous orbital systems for global connectivity and monitoring",
      specs: ["Real-time Monitoring", "Global Coverage", "Low Latency"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FiWifi />,
      name: "HuAVS Suborbital Cargo",
      description: "Go-Gud book interactive tools for economic viability",
      specs: ["Autonomous Navigation", "High Payload", "Eco-friendly"],
      color: "from-teal-500 to-emerald-500"
    },
    {
      icon: <FiCpu />,
      name: "Micro Station Networks",
      description: "Decentralized infrastructure nodes for continuous operations",
      specs: ["Self-sustaining", "Scalable", "Redundant"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FiDatabase />,
      name: "Blockchain Systems",
      description: "Zero-quotable autonomous data management",
      specs: ["Immutable", "Transparent", "Efficient"],
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: <FiZap />,
      name: "EV Stations Network",
      description: "Integrated electric vehicle charging infrastructure",
      specs: ["Fast Charging", "Grid-connected", "Renewable"],
      color: "from-green-500 to-lime-500"
    },
    {
      icon: <FiActivity />,
      name: "Smart Monitoring",
      description: "AI-powered environmental and operational monitoring",
      specs: ["Predictive Analytics", "Real-time Alerts", "Automated"],
      color: "from-rose-500 to-red-500"
    }
  ];

  return (
    <section className="px-3 xs:px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-20" id="technology">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full backdrop-blur-sm bg-white/50 border border-blue-100 mb-3 sm:mb-4">
            <FiServer className="text-[#1b8ebf] text-sm sm:text-base" />
            <span className="text-xs sm:text-sm font-semibold text-[#07366b]">Technology Stack</span>
          </div>
          <h2 className="text-2xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#07366b] mb-3 sm:mb-4">
            Advanced <span className="bg-gradient-to-r from-[#07366b] to-[#07366b] bg-clip-text text-transparent">Technology</span> Systems
          </h2>
          <p className="text-sm xs:text-base sm:text-lg text-white/70 max-w-2xl sm:max-w-3xl mx-auto px-2">
            Cutting-edge systems powering our sustainable infrastructure solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#07366b] mb-4 sm:mb-6">
                Integrated Systems Architecture
              </h3>
              <div className="space-y-3 sm:space-y-4">
                <p className="text-sm sm:text-base text-[#07366b]/80">
                  Each Powair Micro Station is articulated with autonomous Powair Suborbital Satellite and Powair HuAVS suborbital CARGO TYPE Go-Gud –book systems, creating interactive tools for economic viability.
                </p>
                <p className="text-sm sm:text-base text-[#07366b]/80">
                  These systems work in harmony to preserve bespoke life support, stabilize atmospheric equilibrium, and enable sustainable economic growth.
                </p>
              </div>
              
              <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="backdrop-blur-sm bg-white/50 border border-blue-100 rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <div className="text-xl sm:text-2xl font-bold text-[#07366b]">100%</div>
                  <div className="text-xs sm:text-sm text-[#07366b]/70">Uptime Guarantee</div>
                </div>
                <div className="backdrop-blur-sm bg-white/50 border border-blue-100 rounded-lg sm:rounded-xl p-3 sm:p-4">
                  <div className="text-xl sm:text-2xl font-bold text-[#1b8ebf]">AI-Powered</div>
                  <div className="text-xs sm:text-sm text-[#07366b]/70">Monitoring</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="relative mt-6 sm:mt-0"
          >
            <div className="backdrop-blur-xl bg-gradient-to-br from-white/70 to-blue-50/70 border-2 border-white/50 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-xl sm:shadow-2xl">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {technologies.slice(0, 4).map((tech, index) => (
                  <div key={index} className="backdrop-blur-sm bg-white/50 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-blue-100">
                    <div className={`inline-flex p-1.5 sm:p-2 rounded-lg bg-gradient-to-br ${tech.color} mb-2`}>
                      <div className="text-white text-base sm:text-lg md:text-xl">{tech.icon}</div>
                    </div>
                    <h4 className="font-semibold text-[#07366b] text-xs sm:text-sm leading-tight">{tech.name}</h4>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 sm:p-4 backdrop-blur-sm bg-blue-50/50 rounded-lg sm:rounded-xl border border-blue-100">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-r from-[#07366b] to-[#1b8ebf] flex items-center justify-center flex-shrink-0">
                    <FiCloud className="text-white text-sm sm:text-base" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#07366b] text-sm sm:text-base">Cloud Integrated</div>
                    <div className="text-xs text-[#07366b]/70">Real-time data synchronization</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -3 }}
              className="group"
            >
              <div className="h-full backdrop-blur-lg bg-white/60 border-2 border-white/50 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 transition-all duration-500 hover:shadow-lg sm:hover:shadow-xl hover:shadow-[#1b8ebf]/20 hover:border-[#1b8ebf]/30">
                <div className={`inline-flex p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br ${tech.color} mb-3 sm:mb-4`}>
                  <div className="text-white text-xl sm:text-2xl">
                    {tech.icon}
                  </div>
                </div>
                
                <h4 className="text-lg sm:text-xl font-bold text-[#07366b] mb-2 group-hover:text-[#1b8ebf] transition-colors leading-tight">
                  {tech.name}
                </h4>
                
                <p className="text-[#07366b]/80 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                  {tech.description}
                </p>
                
                <div className="space-y-1.5 sm:space-y-2">
                  {tech.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#07366b] to-[#1b8ebf] flex-shrink-0"></div>
                      <span className="text-xs text-[#07366b]/70 leading-tight">{spec}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-blue-100/50">
                  <div className="text-xs font-semibold text-[#1b8ebf]">
                    System {index + 1}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;