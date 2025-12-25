// // src/components/Footer.jsx
// import React from 'react';
// import { motion } from 'framer-motion';
// import { FaInstagram, FaFacebook, FaYoutube, FaTwitter } from 'react-icons/fa';

// const Footer = () => {
//   const socialLinks = [
//     { icon: <FaInstagram />, label: 'Instagram', color: 'pink' },
//     { icon: <FaFacebook />, label: 'Facebook', color: 'blue' },
//     { icon: <FaYoutube />, label: 'YouTube', color: 'red' },
//     { icon: <FaTwitter />, label: 'Twitter', color: 'sky' }
//   ];

//   return (
//     <footer className="py-12 px-8 border-t border-emerald-900/30 relative overflow-hidden">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
//       </div>

//       <div className="max-w-6xl mx-auto relative z-10">
//         <div className="flex flex-col md:flex-row justify-between items-center mb-8">
//           <motion.div 
//             className="mb-6 md:mb-0"
//             initial={{ opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
//                 <span className="text-white font-bold text-xl">W</span>
//               </div>
//               <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">
//                 Waycz Yoga
//               </h2>
//             </div>
//             <p className="text-slate-400 max-w-md">
//               Transforming lives through the ancient wisdom of yoga, powered by modern technology
//             </p>
//           </motion.div>

//           <motion.div 
//             className="text-center"
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <p className="text-slate-400 mb-4">Connect with our community</p>
//             <div className="flex gap-4 justify-center">
//               {socialLinks.map((social, index) => (
//                 <motion.a
//                   key={index}
//                   href="#"
//                   whileHover={{ y: -3, scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   className={`w-12 h-12 rounded-full bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-300 hover:text-${social.color}-400 hover:border-${social.color}-500/30 transition-all`}
//                 >
//                   {social.icon}
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>
//         </div>

//         <div className="pt-8 border-t border-slate-800/30 text-center">
//           <p className="text-slate-500">
//             © {new Date().getFullYear()} Waycz Yoga. All rights reserved.
//           </p>
//           <p className="text-sm text-slate-600 mt-2">
//             "Yoga is the journey of the self, through the self, to the self." — The Bhagavad Gita
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;






// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram, FiYoutube, FiGithub, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FiLinkedin />, label: "LinkedIn" },
    { icon: <FiTwitter />, label: "Twitter" },
    { icon: <FiFacebook />, label: "Facebook" },
    { icon: <FiInstagram />, label: "Instagram" },
    { icon: <FiYoutube />, label: "YouTube" },
    { icon: <FiGithub />, label: "GitHub" }
  ];

//   const quickLinks = [
//     { label: "Home" },
//     { label: "Services" },
//     { label: "Technology" },
//     { label: "Solutions" },
//     { label: "Leadership" },
//     { label: "Contact" }
//   ];

  const services = [
    { label: "Infrastructure Development" },
    { label: "Environmental Solutions" },
    { label: "Digital Currency Systems" },
    { label: "Autonomous Cities" },
    { label: "Satellite Systems" },
    { label: "Economic Models" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-blue-200/50">
      <div className="px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-[#07366b] to-[#07366b] bg-clip-text text-transparent">
                  WAY.CZ GROUP
                </h3>
                <p className="text-sm text-white/70 mt-2">
                  Transforming infrastructure for a sustainable future through innovation and technology.
                </p>
              </div>
              
              <div className="space-y-3">
                <p className="text-white/80 text-sm">
                  <span className="font-semibold text-[#07366b]">Vision:</span> Sustainable autonomous infrastructure
                </p>
                <p className="text-white/80 text-sm">
                  <span className="font-semibold text-[#07366b]">Mission:</span> Environmental balance through innovation
                </p>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              {/* <h4 className="text-lg font-bold text-[#07366b] mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={`#${link.label.toLowerCase()}`}
                      className="text-[#07366b]/70 hover:text-[#1b8ebf] transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#07366b] to-[#1b8ebf] group-hover:scale-125 transition-transform"></div>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul> */}
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-lg font-bold text-[#07366b] mb-6">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#"
                      className="text-white/70 hover:text-[#1b8ebf] transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#1b8ebf] to-[#07366b] group-hover:scale-125 transition-transform"></div>
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact & Social */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-lg font-bold text-[#07366b] mb-6">Connect With Us</h4>
              
              <div className="mb-8">
                <p className="text-white/70 text-sm mb-4">
                  Subscribe to our newsletter for updates on innovative solutions.
                </p>
                
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Your email"
                    className="flex-1 backdrop-blur-sm bg-white/50 border border-blue-100 rounded-xl px-4 py-2 text-[#07366b] placeholder-[#07366b]/50 text-sm focus:outline-none focus:border-[#1b8ebf]"
                  />
                  <button className="bg-gradient-to-r from-[#07366b] to-[#1b8ebf] text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:shadow-lg hover:shadow-[#1b8ebf]/30">
                    Subscribe
                  </button>
                </div>
              </div>

              <div>
                <h5 className="text-sm font-semibold text-[#07366b] mb-4">Follow Us</h5>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className="w-10 h-10 rounded-xl backdrop-blur-sm bg-white/50 border border-blue-100 flex items-center justify-center text-[#07366b] hover:bg-gradient-to-r hover:from-[#07366b] hover:to-[#1b8ebf] hover:text-white hover:border-transparent transition-all duration-300"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="border-t border-blue-200/50 my-8"></div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div className="text-center md:text-left">
              <p className="text-sm text-[#07366b]/60">
                &copy; {currentYear} WAY.CZ Group International. All rights reserved.
              </p>
              <p className="text-xs text-[#07366b]/40 mt-1">
                Transforming infrastructure for a sustainable future.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-[#07366b]/60">
              <a href="#" className="hover:text-[#1b8ebf] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#1b8ebf] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#1b8ebf] transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-[#1b8ebf] transition-colors">Disclaimer</a>
            </div>
          </motion.div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 right-8 backdrop-blur-lg bg-white/70 border border-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-[#07366b] hover:text-[#1b8ebf] shadow-lg hover:shadow-xl transition-all"
          >
            <FiArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;