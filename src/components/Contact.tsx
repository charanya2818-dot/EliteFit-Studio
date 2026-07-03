import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: 'Visit Us',
      info: '123 Fitness Street, Downtown',
      detail: 'Mumbai, Maharashtra 400001',
    },
    {
      icon: FaPhone,
      title: 'Call Us',
      info: '+91 98765 43210',
      detail: 'Mon-Fri: 9AM - 8PM',
    },
    {
      icon: FaEnvelope,
      title: 'Email Us',
      info: 'info@elitefitstudio.com',
      detail: 'We reply within 24 hours',
    },
    {
      icon: FaClock,
      title: 'Gym Hours',
      info: 'Open 24/7',
      detail: 'Staffed: 5AM - 11PM',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, #E50914 10px, #E50914 11px)`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat']">
            Get In <span className="text-[#E50914]">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Ready to start your fitness journey? Contact us today and let's make it happen!
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-2xl text-center"
            >
              <div className="inline-block p-4 bg-[#E50914] rounded-full mb-4">
                <item.icon className="text-3xl text-white" />
              </div>
              <h3 className="font-bold text-white mb-2 font-['Montserrat']">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm mb-1">{item.info}</p>
              <p className="text-gray-500 text-xs">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-6 font-['Montserrat']">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full bg-[#0A0A0A] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                  className="w-full bg-[#0A0A0A] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone"
                  className="w-full bg-[#0A0A0A] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Tell us about your fitness goals..."
                  className="w-full bg-[#0A0A0A] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-[#E50914] text-white px-8 py-4 rounded-full font-bold hover:bg-[#FF4D4D] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#E50914]/50"
              >
                <FaPaperPlane />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-3xl overflow-hidden h-full min-h-[500px]"
          >
            <div className="w-full h-full bg-gradient-to-br from-[#1F1F1F] to-[#0A0A0A] flex items-center justify-center relative">
              {/* Map Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <FaMapMarkerAlt className="text-6xl text-[#E50914] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2 font-['Montserrat']">
                    EliteFit Studio
                  </h3>
                  <p className="text-gray-400 mb-4">
                    123 Fitness Street, Downtown<br />
                    Mumbai, Maharashtra 400001
                  </p>
                  <motion.a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block bg-[#E50914] text-white px-6 py-3 rounded-full font-bold hover:bg-[#FF4D4D] transition-colors"
                  >
                    Get Directions
                  </motion.a>
                </div>
              </div>

              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle, #E50914 2px, transparent 2px)`,
                  backgroundSize: '30px 30px'
                }} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
