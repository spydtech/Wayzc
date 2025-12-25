// src/components/Leadership.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiAward, FiBriefcase, FiMapPin, FiGlobe, FiTrendingUp } from 'react-icons/fi';

const Leadership = () => {
  const leaders = [
    {
      name: "Mario Verissimo Horta Lopes",
      role: "Founder & Chairman",
      qualifications: "MD, BSc Aeron Eng., MSc Physics",
      position: "Author, Founder, Chairman",
      company: "WAY.CZ International",
      achievements: [
        "Aeronautical Engineering Expert",
        "Physics Research Scholar",
        "Infrastructure Innovator",
        "Sustainable Technology Pioneer"
      ],
      imageColor: "from-[#07366b] to-[#1b8ebf]"
    },
    {
      name: "Prachie Sorte Jagtap",
      role: "India Director & Co-Founder",
      qualifications: "MBA-IT, FLC, S.GBV/i",
      position: "India Director, Co-Founder",
      company: "WAY.CZ International",
      achievements: [
        "Business Technology Leader",
        "Financial Management Expert",
        "Strategic Planning Specialist",
        "Digital Transformation Expert"
      ],
      imageColor: "from-[#1b8ebf] to-[#07366b]"
    }
  ];

  return (
    <section className="px-4 sm:px-6 md:px-8 py-12 md:py-20" id="leadership">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm bg-white/50 border border-blue-100 mb-4">
            <FiUser className="text-[#1b8ebf]" />
            <span className="text-sm font-semibold text-[#07366b]">Our Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#07366b] mb-4">
            Visionary <span className="bg-gradient-to-r from-[#07366b] to-[#07366b] bg-clip-text text-transparent">Leadership</span>
          </h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            Experts driving innovation and sustainable development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="h-full backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-2xl p-6 md:p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-[#1b8ebf]/20 hover:border-[#1b8ebf]/30">
                <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                  <div className="relative">
                    <div className={`w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br ${leader.imageColor} flex items-center justify-center shadow-xl`}>
                      <FiUser className="text-white text-5xl md:text-6xl" />
                    </div>
                    <div className="absolute -bottom-3 -right-3 backdrop-blur-md bg-white/80 p-3 rounded-full border border-white/50">
                      {index === 0 ? <FiBriefcase className="text-[#07366b]" /> : <FiMapPin className="text-[#1b8ebf]" />}
                    </div>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold text-[#07366b] mb-2 group-hover:text-[#1b8ebf] transition-colors">
                      {leader.name}
                    </h3>
                    
                    <div className="mb-4">
                      <p className="text-lg font-semibold text-[#1b8ebf]">
                        {leader.role}
                      </p>
                      <p className="text-sm text-[#07366b]/70">
                        {leader.qualifications}
                      </p>
                    </div>
                    
                    <div className="mb-6">
                      <div className="flex items-center justify-center md:justify-start gap-2 text-[#07366b]/90 mb-2">
                        <FiAward className="text-[#1b8ebf]" />
                        <span className="font-medium">{leader.position}</span>
                      </div>
                      <p className="text-[#07366b] font-semibold">
                        {leader.company}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      {leader.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#07366b] to-[#1b8ebf]"></div>
                          <span className="text-sm text-[#07366b]/70">
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="backdrop-blur-xl bg-gradient-to-r from-white/70 to-blue-50/70 border-2 border-white/50 rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-2xl font-bold text-[#07366b] mb-6 text-center">
            Our Vision & Mission
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#07366b] to-[#1b8ebf] flex items-center justify-center">
                  <FiGlobe className="text-white text-2xl" />
                </div>
                <h4 className="text-xl font-semibold text-[#07366b]">Vision</h4>
              </div>
              <p className="text-[#07366b]/80">
                To create sustainable, autonomous infrastructure systems that transform 
                economic corridors into polyhybrid markets, fostering environmental 
                balance and economic growth through innovative technology.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1b8ebf] to-[#07366b] flex items-center justify-center">
                  <FiTrendingUp className="text-white text-2xl" />
                </div>
                <h4 className="text-xl font-semibold text-[#07366b]">Mission</h4>
              </div>
              <p className="text-[#07366b]/80">
                To develop and implement cutting-edge solutions that preserve life support 
                systems, stabilize atmospheric conditions, enable autonomous cities, and 
                create sustainable economic models through digital innovation.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Leadership;