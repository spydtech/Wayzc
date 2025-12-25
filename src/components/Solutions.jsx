// src/components/Solutions.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiTarget, FiBarChart2, FiUsers, FiMapPin, FiAward, FiGlobe, FiZap } from 'react-icons/fi';

const Solutions = () => {
  const solutions = [
    {
      icon: <FiMapPin />,
      title: "Delhi-Gujarat Corridor",
      description: "Transforming into a decentralized bespoke polyhybrid market",
      benefits: ["Economic Growth", "Infrastructure Development", "Job Creation"],
      color: "from-blue-400 to-cyan-400"
    },
    {
      icon: <FiTarget />,
      title: "Economic Viability",
      description: "Sustainable economic models through innovative infrastructure",
      benefits: ["ROI Optimization", "Market Expansion", "Investment Security"],
      color: "from-teal-400 to-emerald-400"
    },
    {
      icon: <FiBarChart2 />,
      title: "Market Development",
      description: "Creating new economic opportunities and markets",
      benefits: ["New Industries", "Export Opportunities", "Global Partnerships"],
      color: "from-purple-400 to-pink-400"
    },
    {
      icon: <FiUsers />,
      title: "Community Impact",
      description: "Positive social and economic impact on local communities",
      benefits: ["Improved Livelihoods", "Skill Development", "Quality of Life"],
      color: "from-amber-400 to-orange-400"
    },
    {
      icon: <FiAward />,
      title: "Sustainability Standards",
      description: "Setting new benchmarks in sustainable development",
      benefits: ["Environmental Protection", "Resource Efficiency", "Circular Economy"],
      color: "from-green-400 to-lime-400"
    },
    {
      icon: <FiCheckCircle />,
      title: "Quality Assurance",
      description: "Ensuring highest standards in all our projects",
      benefits: ["Certified Quality", "Safety Standards", "Continuous Improvement"],
      color: "from-rose-400 to-red-400"
    }
  ];

  return (
    <section className="px-4 sm:px-6 md:px-8 py-12 md:py-20" id="solutions">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm bg-white/50 border border-blue-100 mb-4">
            <FiGlobe className="text-[#1b8ebf]" />
            <span className="text-sm font-semibold text-[#07366b]">Our Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#07366b] mb-4">
            Comprehensive <span className="bg-gradient-to-r from-[#07366b] to-[#07366b] bg-clip-text text-transparent">Infrastructure</span> Solutions
          </h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            End-to-end solutions for infrastructure development and economic growth
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-[#07366b] mb-4">
                The Polyhybrid Market Vision
              </h3>
              <p className="text-[#07366b]/80 mb-4">
                Our vision transforms the Delhi-Gujarat corridor into a decentralized, 
                bespoke polyhybrid market system that creates unprecedented economic 
                viability through innovative infrastructure solutions.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="backdrop-blur-sm bg-white/50 p-4 rounded-xl border border-blue-100">
                  <div className="text-2xl font-bold text-[#07366b]">100%</div>
                  <div className="text-xs text-[#07366b]/70">Sustainable</div>
                </div>
                <div className="backdrop-blur-sm bg-white/50 p-4 rounded-xl border border-blue-100">
                  <div className="text-2xl font-bold text-[#1b8ebf]">24/7</div>
                  <div className="text-xs text-[#07366b]/70">Operations</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-start gap-4 backdrop-blur-sm bg-white/50 p-4 rounded-xl border border-blue-100">
              <div className="text-[#1b8ebf] text-2xl mt-1">
                <FiCheckCircle />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-[#07366b] mb-2">
                  Continuous Value Addition
                </h4>
                <p className="text-[#07366b]/80">
                  Applying locally digital Intra Currency with continuous value addition 
                  and zero fluctuation for stable economic growth.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 backdrop-blur-sm bg-white/50 p-4 rounded-xl border border-blue-100">
              <div className="text-[#07366b] text-2xl mt-1">
                <FiZap />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-[#07366b] mb-2">
                  Environmental Sustainability
                </h4>
                <p className="text-[#07366b]/80">
                  Stabilizing aerobic dynamic equilibrium to annul greenhouse effects, 
                  water acidification, and atmospheric acidification.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="h-full backdrop-blur-lg bg-white/60 border-2 border-white/50 rounded-2xl p-6 transition-all duration-500 hover:shadow-xl hover:shadow-[#1b8ebf]/20 hover:border-[#1b8ebf]/30">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${solution.color} mb-4`}>
                  <div className="text-white text-2xl">
                    {solution.icon}
                  </div>
                </div>
                
                <h4 className="text-xl font-bold text-[#07366b] mb-3 group-hover:text-[#1b8ebf] transition-colors">
                  {solution.title}
                </h4>
                
                <p className="text-[#07366b]/80 text-sm mb-4">
                  {solution.description}
                </p>
                
                <div className="space-y-2">
                  {solution.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#07366b] to-[#1b8ebf]"></div>
                      <span className="text-sm text-[#07366b]/70">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;