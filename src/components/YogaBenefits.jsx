// src/components/YogaBenefits.jsx
import React from 'react';
import { motion } from 'framer-motion';

const YogaBenefits = () => {
  const benefits = [
    {
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120',
      title: 'Physical Well-being',
      points: [
        'Improved flexibility & strength',
        'Better posture & balance',
        'Enhanced respiratory function',
        'Boosted immune system'
      ],
      color: 'emerald'
    },
    {
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2099',
      title: 'Mental Clarity',
      points: [
        'Reduced stress & anxiety',
        'Improved focus & concentration',
        'Better sleep quality',
        'Enhanced emotional stability'
      ],
      color: 'teal'
    },
    {
      image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070',
      title: 'Spiritual Growth',
      points: [
        'Deeper self-awareness',
        'Connection with inner self',
        'Mindfulness practice',
        'Holistic life balance'
      ],
      color: 'cyan'
    }
  ];

  return (
    <section className="py-16 px-6 md:px-8 bg-gradient-to-b from-slate-900/30 to-transparent">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h3 className="text-4xl font-bold mb-4">Transform Your Life</h3>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
          Experience the profound benefits of regular yoga practice through our scientifically-backed programs
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -10 }}
            className="group relative overflow-hidden rounded-2xl"
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${benefit.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
            </div>
            
            {/* Content */}
            <div className="relative p-8 h-full min-h-[400px] flex flex-col justify-end">
              <div className="mb-6">
                <div className={`inline-block px-4 py-1 rounded-full bg-${benefit.color}-500/20 border border-${benefit.color}-500/30 mb-4`}>
                  <span className={`text-${benefit.color}-300 text-sm font-semibold`}>
                    {benefit.title}
                  </span>
                </div>
                
                <ul className="space-y-3">
                  {benefit.points.map((point, idx) => (
                    <motion.li 
                      key={idx}
                      className="flex items-center text-white/90"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 + 0.3 }}
                    >
                      <div className={`w-2 h-2 rounded-full bg-${benefit.color}-400 mr-3`}></div>
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              {/* Hover Effect Line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-${benefit.color}-500 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-500`}></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default YogaBenefits;