// src/components/Contact.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend, FiGlobe, FiMessageSquare, FiClock } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({
      name: '',
      email: '',
      company: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: "Email",
      details: ["prachi.jagtap@wayczi.com","mario.hortalopes@wayczi.com" ],
      description: "For general inquiries and partnerships"
    },
    {
      icon: <FiPhone />,
      title: "Phone",
      details: ["+91 80878 72826"],
    //   description: "Available Monday to Friday, 9 AM - 6 PM"
    },
    {
      icon: <FiMapPin />,
      title: "Offices",
      details: ["Prague, Czech Republic", "Delhi, India"],
      description: "Global headquarters and regional offices"
    },
    {
      icon: <FiGlobe />,
      title: "Website",
      details: ["www.wayczi.com"],
      description: "Visit our online platforms"
    }
  ];

  return (
    <section className="px-4 sm:px-6 md:px-8 py-12 md:py-20" id="contact">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm bg-white/50 border border-blue-100 mb-4">
            <FiMessageSquare className="text-[#1b8ebf]" />
            <span className="text-sm font-semibold text-[#07366b]">Contact Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#07366b] mb-4">
            Get In <span className="bg-gradient-to-r from-[#07366b] to-[#07366b] bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            Connect with us to explore partnership opportunities and innovative solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-[#07366b] mb-6">
                Contact Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="backdrop-blur-sm bg-white/50 p-4 rounded-xl border border-blue-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#07366b] to-[#1b8ebf] flex items-center justify-center">
                        <div className="text-white text-lg">
                          {info.icon}
                        </div>
                      </div>
                      <h4 className="font-semibold text-[#07366b]">
                        {info.title}
                      </h4>
                    </div>
                    
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-sm text-[#07366b]/90">
                          {detail}
                        </p>
                      ))}
                    </div>
                    
                    <p className="text-xs text-[#07366b]/70 mt-2">
                      {info.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* <div className="backdrop-blur-xl bg-gradient-to-r from-white/70 to-blue-50/70 border-2 border-white/50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1b8ebf] to-[#07366b] flex items-center justify-center">
                  <FiClock className="text-white text-lg" />
                </div>
                <h3 className="text-xl font-bold text-[#07366b]">
                  Business Hours
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 backdrop-blur-sm bg-white/50 rounded-lg">
                  <span className="text-[#07366b]/80">Monday - Friday</span>
                  <span className="font-semibold text-[#07366b]">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-3 backdrop-blur-sm bg-white/50 rounded-lg">
                  <span className="text-[#07366b]/80">Saturday</span>
                  <span className="font-semibold text-[#07366b]">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-3 backdrop-blur-sm bg-white/50 rounded-lg">
                  <span className="text-[#07366b]/80">Sunday</span>
                  <span className="font-semibold text-[#1b8ebf]">Emergency Only</span>
                </div>
              </div>
            </div> */}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-2xl p-6 md:p-8 shadow-2xl shadow-[#07366b]/10">
              <h3 className="text-2xl font-bold text-[#07366b] mb-6">
                Send Us a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#07366b] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full backdrop-blur-sm bg-white/50 border border-blue-100 rounded-xl px-4 py-3 text-[#07366b] placeholder-[#07366b]/50 focus:outline-none focus:border-[#1b8ebf] focus:ring-2 focus:ring-[#1b8ebf]/20 transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-[#07366b] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full backdrop-blur-sm bg-white/50 border border-blue-100 rounded-xl px-4 py-3 text-[#07366b] placeholder-[#07366b]/50 focus:outline-none focus:border-[#1b8ebf] focus:ring-2 focus:ring-[#1b8ebf]/20 transition-all"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-[#07366b] mb-2">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full backdrop-blur-sm bg-white/50 border border-blue-100 rounded-xl px-4 py-3 text-[#07366b] placeholder-[#07366b]/50 focus:outline-none focus:border-[#1b8ebf] focus:ring-2 focus:ring-[#1b8ebf]/20 transition-all"
                    placeholder="Enter company name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-[#07366b] mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full backdrop-blur-sm bg-white/50 border border-blue-100 rounded-xl px-4 py-3 text-[#07366b] placeholder-[#07366b]/50 focus:outline-none focus:border-[#1b8ebf] focus:ring-2 focus:ring-[#1b8ebf]/20 transition-all resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  ></textarea>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="group w-full sm:w-auto bg-gradient-to-r from-[#07366b] to-[#1b8ebf] text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#1b8ebf]/40 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Send Message
                    <FiSend className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <div className="text-xs text-[#07366b]/60 text-center sm:text-right">
                    * Required fields<br />
                    We'll get back to you within 24 hours
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;