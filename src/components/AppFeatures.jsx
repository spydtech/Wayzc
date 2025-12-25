// src/components/AppFeatures.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaVideo, 
  FaAppleAlt, 
  FaHeadSideVirus, 
  FaChartLine, 
  FaUsers,
  FaBrain 
} from 'react-icons/fa';
import { GiMeditation } from 'react-icons/gi';

const AppFeatures = () => {
  const features = [
    {
      icon: <FaVideo className="text-2xl" />,
      title: '300+ Yoga Practice Videos',
      desc: 'From basic asanas to advanced flows, guided by certified instructors',
      gradient: 'from-emerald-500 to-green-500'
    },
    {
      icon: <FaAppleAlt className="text-2xl" />,
      title: 'Ayurvedic Nutrition Plans',
      desc: 'Personalized meal guidance based on your dosha and yoga practice',
      gradient: 'from-teal-500 to-cyan-500'
    },
    {
      icon: <FaHeadSideVirus className="text-2xl" />,
      title: 'Therapy for Stress & Anxiety',
      desc: 'Specialized sessions combining yoga with modern therapy techniques',
      gradient: 'from-blue-500 to-indigo-500'
    },
    {
      icon: <GiMeditation className="text-2xl" />,
      title: 'Beginner → Master Programs',
      desc: 'Structured learning paths tailored to your spiritual journey',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <FaUsers className="text-2xl" />,
      title: 'Weekly Live Guru Sessions',
      desc: 'Interactive sessions with renowned yoga masters from across India',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: <FaChartLine className="text-2xl" />,
      title: 'Progress Analytics Dashboard',
      desc: 'Track your spiritual growth with detailed insights and milestones',
      gradient: 'from-yellow-500 to-amber-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="py-16 px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
          <span className="text-emerald-400 font-semibold tracking-widest">FEATURES</span>
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
        </div>
        <h3 className="text-4xl font-bold mb-4">App Features</h3>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Everything you need for a complete mind-body-soul transformation
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              scale: 1.02,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="group relative"
          >
            {/* Card Glow Effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.gradient} rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500`}></div>
            
            {/* Feature Card */}
            <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/50 p-8 rounded-2xl border border-slate-700/30">
              {/* Icon Container */}
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} mb-6`}>
                <div className="text-white">{feature.icon}</div>
              </div>
              
              {/* Content */}
              <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
              <p className="text-slate-300 leading-relaxed">{feature.desc}</p>
              
              {/* Hover Line */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent group-hover:w-3/4 transition-all duration-300"></div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default AppFeatures;