import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Trainers = () => {
  const trainers = [
    {
      name: 'Alex Carter',
      role: 'Strength Coach',
      experience: '8 Years Experience',
      image: 'https://images.pexels.com/photos/32695885/pexels-photo-32695885.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      specialization: 'Olympic Lifting & Powerlifting',
    },
    {
      name: 'Sophia Lee',
      role: 'Yoga Instructor',
      experience: '6 Years Experience',
      image: 'https://images.pexels.com/photos/4662326/pexels-photo-4662326.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      specialization: 'Hatha & Vinyasa Yoga',
    },
    {
      name: 'Michael Ross',
      role: 'CrossFit Coach',
      experience: '10 Years Experience',
      image: 'https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      specialization: 'HIIT & Functional Training',
    },
    {
      name: 'Emma Watson',
      role: 'Nutrition Expert',
      experience: '7 Years Experience',
      image: 'https://images.pexels.com/photos/13951240/pexels-photo-13951240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      specialization: 'Sports Nutrition & Diet Planning',
    },
  ];

  const socialLinks = [
    { icon: FaFacebookF, color: '#1877F2' },
    { icon: FaTwitter, color: '#1DA1F2' },
    { icon: FaInstagram, color: '#E4405F' },
    { icon: FaLinkedinIn, color: '#0A66C2' },
  ];

  return (
    <section id="trainers" className="py-20 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, #E50914 25%, transparent 25%, transparent 75%, #E50914 75%, #E50914), linear-gradient(45deg, #E50914 25%, transparent 25%, transparent 75%, #E50914 75%, #E50914)`,
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 30px 30px'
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
            Meet Our <span className="text-[#E50914]">Trainers</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Our certified professionals are dedicated to helping you achieve your fitness goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl">
                {/* Image */}
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="absolute inset-0 bg-[#E50914]/0 group-hover:bg-[#E50914]/30 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold mb-1 text-white font-['Montserrat']">
                    {trainer.name}
                  </h3>
                  <p className="text-[#E50914] font-semibold mb-1">{trainer.role}</p>
                  <p className="text-gray-300 text-sm mb-2">{trainer.experience}</p>
                  <p className="text-gray-400 text-xs mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {trainer.specialization}
                  </p>

                  {/* Social Links */}
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {socialLinks.map((social, idx) => (
                      <motion.a
                        key={idx}
                        href="#"
                        whileHover={{ scale: 1.2, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#E50914] transition-colors"
                      >
                        <social.icon className="text-white text-sm" />
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Corner Badge */}
                <div className="absolute top-4 right-4 bg-[#E50914] text-white px-3 py-1 rounded-full text-xs font-bold">
                  Certified
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">
            Want to train with the best? Book a session with our expert trainers.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#E50914] text-white px-8 py-3 rounded-full font-bold hover:bg-[#FF4D4D] transition-colors shadow-lg shadow-[#E50914]/50"
          >
            Book a Session
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Trainers;
