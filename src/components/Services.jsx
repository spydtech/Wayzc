// src/components/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiDroplet, 
  FiWind, 
  FiCpu, 
  FiGlobe, 
  FiShield,
  FiTrendingUp,
  FiZap,
  FiCloud,
  FiDatabase,
  FiActivity,
  FiLayers
} from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      icon: <FiDroplet />,
      title: "Life Support Systems",
      description: "Continuous water and energy supply through bespoke micro-stations",
      features: ["24/7 Supply", "Renewable Sources", "Zero Waste"],
      color: "from-blue-400 to-cyan-400"
    },
    {
      icon: <FiWind />,
      title: "Atmospheric Equilibrium",
      description: "Stabilizing aerobic dynamic equilibrium in mid and low troposphere",
      features: ["CO₂ Reduction", "Acidification Control", "Climate Stabilization"],
      color: "from-teal-400 to-emerald-400"
    },
    {
      icon: <FiCpu />,
      title: "Autonomous Data Centers",
      description: "Bi-Autonomous cities with self-sustaining digital infrastructure",
      features: ["Zero Carbon", "Blockchain Integration", "AI Management"],
      color: "from-purple-400 to-pink-400"
    },
    {
      icon: <FiGlobe />,
      title: "Digital Intra Currency",
      description: "Local digital currency with continuous value addition",
      features: ["Zero Fluctuation", "Value Growth", "Local Economy"],
      color: "from-amber-400 to-orange-400"
    },
    {
      icon: <FiShield />,
      title: "Pollutant Solutions",
      description: "Advanced systems for sustainable industrial operations",
      features: ["Emission Control", "Waste Management", "Clean Production"],
      color: "from-green-400 to-lime-400"
    },
    {
      icon: <FiTrendingUp />,
      title: "Economic Viability",
      description: "Creating sustainable economic models through innovation",
      features: ["Market Growth", "Investment Returns", "Community Dev"],
      color: "from-rose-400 to-red-400"
    }
  ];

  return (
    <section className="px-4 sm:px-6 md:px-8 py-12 md:py-20" id="services">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm bg-white/50 border border-blue-100 mb-4">
            <FiLayers className="text-[#1b8ebf]" />
            <span className="text-sm font-semibold text-[#07366b]">Core Functions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#07366b] mb-4">
            Comprehensive Solutions for{' '}
            <span className="bg-gradient-to-r from-[#07366b] to-[#07366b] bg-clip-text text-transparent">
              Sustainable Growth
            </span>
          </h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            Innovative systems designed to transform infrastructure and create economic viability
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="h-full backdrop-blur-lg bg-white/60 border-2 border-white/50 rounded-2xl p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-[#1b8ebf]/20 hover:border-[#1b8ebf]/30">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-4`}>
                  <div className="text-white text-2xl">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-[#07366b] mb-3 group-hover:text-[#1b8ebf] transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-[#07366b]/70 mb-4">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#07366b] to-[#1b8ebf]"></div>
                      <span className="text-sm font-medium text-[#07366b]/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center justify-between pt-4 border-t border-blue-100/50">
                  <span className="text-xs font-semibold text-[#1b8ebf]">
                    Function {index + 1}
                  </span>
                  <button className="text-xs font-medium text-[#07366b] hover:text-[#1b8ebf] transition-colors">
                    Learn more →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 backdrop-blur-xl bg-gradient-to-r from-white/70 to-blue-50/70 border-2 border-white/50 rounded-2xl p-6 md:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#07366b] mb-2">100+</div>
              <div className="text-sm text-[#07366b]/70">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#1b8ebf] mb-2">50+</div>
              <div className="text-sm text-[#07366b]/70">Expert Engineers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#07366b] mb-2">24/7</div>
              <div className="text-sm text-[#07366b]/70">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;