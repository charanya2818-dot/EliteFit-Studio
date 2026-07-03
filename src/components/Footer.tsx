import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaDumbbell, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Membership', href: '#membership' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Weight Training',
    'Cardio Training',
    'Yoga',
    'CrossFit',
    'Personal Training',
    'Nutrition Guidance',
  ];

  const socialLinks = [
    { icon: FaFacebookF, href: '#', color: 'hover:bg-[#1877F2]' },
    { icon: FaTwitter, href: '#', color: 'hover:bg-[#1DA1F2]' },
    { icon: FaInstagram, href: '#', color: 'hover:bg-[#E4405F]' },
    { icon: FaLinkedinIn, href: '#', color: 'hover:bg-[#0A66C2]' },
    { icon: FaYoutube, href: '#', color: 'hover:bg-[#FF0000]' },
  ];

  return (
    <footer className="bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, #E50914 2px, #E50914 4px)`,
          backgroundSize: '100% 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 mb-4"
            >
              <FaDumbbell className="text-[#E50914] text-3xl" />
              <span className="text-2xl font-bold font-['Montserrat'] text-white">
                EliteFit <span className="text-[#E50914]">Studio</span>
              </span>
            </motion.div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Transform your body and mind with world-class training, modern equipment, and a supportive community.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center ${social.color} transition-colors`}
                >
                  <social.icon className="text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white font-['Montserrat']">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#E50914] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-[#E50914] group-hover:w-3 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white font-['Montserrat']">
              Our Services
            </h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-[#E50914] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-[#E50914] group-hover:w-3 transition-all" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white font-['Montserrat']">
              Newsletter
            </h3>
            <p className="text-gray-400 mb-4">
              Subscribe to get fitness tips and exclusive offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-white/10 border border-gray-700 rounded-full px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#E50914] transition-colors pr-12"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#E50914] rounded-full flex items-center justify-center hover:bg-[#FF4D4D] transition-colors"
                >
                  <FaEnvelope className="text-white text-sm" />
                </motion.button>
              </div>
            </form>
            <p className="text-gray-500 text-xs mt-3">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 EliteFit Studio. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              Made with <FaHeart className="text-[#E50914] animate-pulse" /> by EliteFit Team
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-[#E50914] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-[#E50914] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E50914]/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF4D4D]/10 rounded-full blur-3xl -z-10" />
    </footer>
  );
};

export default Footer;
