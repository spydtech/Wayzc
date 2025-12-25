// src/components/Header.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiChevronRight, FiGlobe, FiTarget, FiZap, FiUsers, FiMapPin } from 'react-icons/fi';
import companyLogo from '../assets/Picture1 - Edited.png';

const Header = () => {
  const features = ['INNOVATIVE', 'SUSTAINABLE', 'AUTONOMOUS'];
  const locations = ['Dubai', 'Pune', 'Delhi', 'Bangalore', 'Mumbai', 'Hyderabad'];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <header className="pt-4 md:pt-16 px-3 sm:px-4 md:px-8 text-center relative overflow-hidden">
      {/* Logo and Company Name Section */}
      <motion.div 
        className="flex flex-col items-center justify-center gap-3 sm:gap-5 md:gap-8 mb-6 md:mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        {/* Logo Container with Glass Effect */}
        <motion.div 
          className="relative p-2 sm:p-3 backdrop-blur-xl bg-white/80 border-2 border-white/50 rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl shadow-[#07366b]/10"
          whileHover={{ scale: 1.05, rotate: 2 }}
          whileTap={{ scale: 0.98 }}
        >
          <img 
            src={companyLogo} 
            alt="WAY.CZ Group Logo"
            className="w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 lg:w-56 lg:h-56 object-contain p-1 sm:p-2"
          />
          <div className="absolute inset-0 rounded-2xl md:rounded-3xl border-2 border-[#1b8ebf]/20 animate-pulse opacity-30"></div>
        </motion.div>
        
        {/* Company Name */}
        <div className="relative px-2">
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-1 md:mb-2">
            WAY.CZ
            <span className="bg-gradient-to-r from-[#07366b] via-[#07366b] to-[#07366b] bg-clip-text text-transparent"> GROUP</span>
          </h1>
          <div className="absolute -inset-2 sm:-inset-4 md:-inset-8 bg-gradient-to-r from-[#1b8ebf]/20 to-[#07366b]/10 blur-xl md:blur-2xl opacity-50 -z-10"></div>
        </div>
        
        {/* Company Tagline */}
        <p className="text-sm xs:text-base sm:text-lg md:text-xl text-white max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg px-2 sm:px-0 font-medium">
          Transforming Infrastructure for a Sustainable Future
        </p>

        {/* Enhanced Launching Soon Section with Locations */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 md:mt-6 w-full max-w-4xl mx-auto"
        >
          {/* Main Launching Soon Container */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-white/30 to-blue-50/20 border-2 border-white/40 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl shadow-[#07366b]/20 mb-4 sm:mb-6">
            <div className="flex flex-col items-center gap-4 sm:gap-6">
              {/* Animated Pulse Ring */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#1b8ebf] to-[#07366b] animate-ping opacity-20"></div>
                <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#07366b] via-[#1b8ebf] to-[#07366b] flex items-center justify-center">
                  <FiMapPin className="text-white text-xl sm:text-2xl md:text-3xl" />
                </div>
              </div>
              
              {/* Launching Soon Text */}
              <div className="text-center">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-4">
                  LAUNCHING <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">SOON</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-white/80 mb-4 sm:mb-6 max-w-2xl mx-auto">
                  Bringing sustainable infrastructure solutions to key global locations
                </p>
                
                {/* Locations Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
                  {locations.map((location, index) => (
                    <motion.div
                      key={location}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + (index * 0.1), duration: 0.5 }}
                      whileHover={{ y: -3, scale: 1.05 }}
                      className="backdrop-blur-md bg-white/30 border border-white/30 rounded-xl p-3 sm:p-4 text-center group cursor-pointer"
                    >
                      <div className="text-[#1b8ebf] text-lg sm:text-xl mb-1 sm:mb-2">
                        <FiMapPin className="inline-block" />
                      </div>
                      <div className="text-white font-semibold text-sm sm:text-base md:text-lg group-hover:text-white transition-colors">
                        {location}
                      </div>
                      <div className="w-8 h-1 bg-gradient-to-r from-[#1b8ebf] to-[#07366b] rounded-full mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Animated Progress Bar */}
              <div className="w-full max-w-md mt-4 sm:mt-6">
                <div className="flex justify-between text-xs sm:text-sm text-white/70 mb-2">
                  <span>Coming Soon</span>
                  <span>100%</span>
                </div>
                <div className="h-2 sm:h-3 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.8, duration: 2, ease: "easeInOut" }}
                    className="h-full bg-gradient-to-r from-[#1b8ebf] via-[#07366b] to-[#1b8ebf] rounded-full"
                  ></motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Animated Features */}
        <motion.div 
          className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-6 mt-3 md:mt-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={feature} 
              className="flex items-center group"
              variants={wordVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="backdrop-blur-sm bg-white/50 border border-blue-100 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5">
                <span className="text-xs xs:text-sm sm:text-base md:text-lg font-semibold text-[#07366b] group-hover:text-[#1b8ebf] transition-colors">
                  {feature}
                </span>
              </div>
              {index < features.length - 1 && (
                <div className="w-4 h-0.5 sm:w-5 sm:h-0.5 md:w-6 md:h-1 bg-gradient-to-r from-[#07366b] to-[#1b8ebf] rounded-full mx-1 sm:mx-1.5 md:mx-2 opacity-50"></div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Main Description with Glass Effect */}
      <motion.div 
        className="max-w-6xl mx-auto mb-8 md:mb-20 px-2 sm:px-3 md:px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <div className="backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-10 lg:p-12 shadow-xl md:shadow-2xl shadow-[#07366b]/10">
          {/* Vision Statement */}
          <div className="text-center mb-6 md:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#07366b] mb-3 md:mb-4">
              Redefining the{' '}
              <span className="bg-gradient-to-r from-[#07366b] to-[#1b8ebf] bg-clip-text text-transparent">
                Delhi-Gujarat Corridor
              </span>
            </h2>
            <p className="text-sm xs:text-base sm:text-lg text-[#07366b]/70 max-w-3xl mx-auto leading-relaxed">
              Transforming into a decentralized bespoke polyhybrid market with economic viability through innovative infrastructure solutions.
            </p>
          </div>
          
          {/* Core Innovation Grid - Fixed equal height */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-8 mb-6 md:mb-10">
            {/* Left Column - Innovation */}
            <motion.div 
              className="h-full"
              whileHover={{ y: -3 }}
            >
              <div className="backdrop-blur-lg bg-gradient-to-br from-white/60 to-blue-50/60 border border-white/40 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 h-full flex flex-col">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 md:mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#07366b] to-[#1b8ebf] flex items-center justify-center flex-shrink-0">
                    <FiZap className="text-white text-lg sm:text-xl" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#07366b]">Core Innovation</h3>
                </div>
                <ul className="space-y-3 sm:space-y-4 flex-grow">
                  {[
                    "Powair Micro Stations Network",
                    "Autonomous Suborbital Systems",
                    "Bi-Autonomous Smart Cities",
                    "Digital Intra Currency System",
                    "EV Infrastructure Network",
                    "Blockchain Data Centers"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 sm:gap-3">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#1b8ebf] mt-1.5 sm:mt-2 flex-shrink-0"></div>
                      <span className="text-xs sm:text-sm md:text-base text-[#07366b]/80 text-left">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            
            {/* Right Column - Functions */}
            <motion.div 
              className="h-full"
              whileHover={{ y: -3 }}
            >
              <div className="backdrop-blur-lg bg-gradient-to-br from-white/60 to-blue-50/60 border border-white/40 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 h-full flex flex-col">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 md:mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#1b8ebf] to-[#07366b] flex items-center justify-center flex-shrink-0">
                    <FiTarget className="text-white text-lg sm:text-xl" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#07366b]">Core Functions</h3>
                </div>
                <ul className="space-y-3 sm:space-y-4 flex-grow">
                  {[
                    "Preserving bespoke life support for continuous water/energy",
                    "Stabilizing aerobic dynamic equilibrium to annul greenhouse effects",
                    "Enabling Bi-Autonomous cities with zero carbon footprint",
                    "Applying digital Intra Currency with continuous value addition",
                    "Saving pollutant industry through sustainable solutions",
                    "Creating economic viability through innovative tools"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 sm:gap-3">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#07366b] mt-1.5 sm:mt-2 flex-shrink-0"></div>
                      <span className="text-xs sm:text-sm md:text-base text-[#07366b]/80 text-left">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
          
          {/* Technology Highlights */}
          <div className="mb-6 md:mb-10">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="w-4 h-0.5 sm:w-5 sm:h-0.5 md:w-6 md:h-0.5 bg-gradient-to-r from-[#07366b] to-[#1b8ebf]"></div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#07366b]">Advanced Systems</h3>
              <div className="w-4 h-0.5 sm:w-5 sm:h-0.5 md:w-6 md:h-0.5 bg-gradient-to-r from-[#1b8ebf] to-[#07366b]"></div>
            </div>
            <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
              {[
                { name: "Powair Satellite", icon: <FiGlobe /> },
                { name: "HuAVS Cargo", icon: <FiTarget /> },
                { name: "Micro Stations", icon: <FiZap /> },
                { name: "Data Centers", icon: <FiUsers /> },
                { name: "EV Network", icon: <FiZap /> },
                { name: "Digital Currency", icon: <FiGlobe /> }
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -3 }}
                  className="backdrop-blur-sm bg-white/50 border border-blue-100 rounded-lg sm:rounded-xl p-2 sm:p-3 md:p-4 text-center"
                >
                  <div className="text-[#1b8ebf] text-xl sm:text-2xl mb-1 sm:mb-2">{tech.icon}</div>
                  <div className="text-[10px] xs:text-xs sm:text-xs md:text-sm font-medium text-[#07366b]">{tech.name}</div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Mission Statement */}
          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-blue-100/50">
            <div className="mt-6 md:mt-8 text-center">
              <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 backdrop-blur-sm bg-white/50 border border-blue-100 rounded-full">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#1b8ebf] animate-pulse"></div>
                <p className="text-xs sm:text-sm text-[#07366b]/70">
                  Transforming infrastructure through innovation and sustainability
                </p>
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#07366b] animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex flex-col items-center gap-1 sm:gap-2 mt-4 sm:mt-0"
      >
        <div className="text-xs text-white font-medium">Scroll to explore</div>
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 sm:w-1 sm:h-3 bg-white/50 rounded-full mt-1 sm:mt-2"
          ></motion.div>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;