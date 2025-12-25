// src/components/EarlyAccess.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaWhatsapp, FaLeaf } from 'react-icons/fa';

const EarlyAccess = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      console.log('Email submitted:', email);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <section className="py-16 px-6 md:px-8 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl text-emerald-500/20"
            style={{
              left: `${20 + i * 30}%`,
              top: `${30 + i * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: i * 0.5
            }}
          >
            <FaLeaf />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-emerald-500 to-transparent"></div>
            <span className="text-emerald-400 font-semibold tracking-widest">EARLY ACCESS</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-emerald-500"></div>
          </div>
          
          <h3 className="text-5xl font-bold mb-6">
            Begin Your{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Spiritual Journey
            </span>
          </h3>
          
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Join our exclusive waitlist and be among the first to experience 
            transformative yoga practices. Limited spots available.
          </p>
        </motion.div>

        {/* Email Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-slate-900/50 to-emerald-900/20 p-8 rounded-2xl border border-emerald-800/30 mb-12"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="inline-flex p-4 rounded-full bg-emerald-500/20 mb-6">
                <FaEnvelope className="text-4xl text-emerald-400" />
              </div>
              <h4 className="text-2xl font-bold text-emerald-300 mb-3">
                Welcome to the Journey! 🙏
              </h4>
              <p className="text-slate-300">
                We've sent you a special welcome meditation. Check your email!
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <FaEnvelope className="text-emerald-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for early access"
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-900/50 border border-emerald-800/50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-white placeholder-slate-400 transition-all"
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold shadow-lg shadow-emerald-900/30 transition-all"
                >
                  Join Waitlist
                </motion.button>
              </div>
              <p className="text-sm text-slate-400 text-center">
                By joining, you agree to receive personalized yoga content and updates
              </p>
            </form>
          )}
        </motion.div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <FaEnvelope className="text-2xl" />,
              title: 'Email',
              info: 'namaste@waycz.com',
              color: 'emerald'
            },
            {
              icon: <FaPhone className="text-2xl" />,
              title: 'Phone',
              info: '+91 98201 04856',
              color: 'teal'
            },
            {
              icon: <FaWhatsapp className="text-2xl" />,
              title: 'WhatsApp',
              info: 'Chat with Yoga Guide',
              color: 'green'
            }
          ].map((contact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`bg-gradient-to-br from-slate-900/30 to-${contact.color}-900/10 p-6 rounded-2xl border border-${contact.color}-800/20 text-center`}
            >
              <div className={`inline-flex p-4 rounded-full bg-${contact.color}-500/20 mb-4`}>
                <div className={`text-${contact.color}-400`}>{contact.icon}</div>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">{contact.title}</h4>
              <p className={`text-${contact.color}-300`}>{contact.info}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EarlyAccess;