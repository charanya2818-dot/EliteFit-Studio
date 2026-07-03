import { motion } from 'framer-motion';
import { FaDumbbell, FaRunning, FaYinYang, FaMusic, FaUserTie, FaFire, FaBolt, FaMedal } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: FaDumbbell,
      title: 'Weight Training',
      description: 'Build muscle and strength with our comprehensive weight training programs.',
      image: 'https://images.pexels.com/photos/2204196/pexels-photo-2204196.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      icon: FaRunning,
      title: 'Cardio Training',
      description: 'Improve endurance and burn calories with high-intensity cardio workouts.',
      image: 'https://images.pexels.com/photos/4853865/pexels-photo-4853865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      icon: FaYinYang,
      title: 'Yoga',
      description: 'Find balance and flexibility through mindful yoga practices.',
      image: 'https://images.pexels.com/photos/3838335/pexels-photo-3838335.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      icon: FaMusic,
      title: 'Zumba',
      description: 'Dance your way to fitness with energetic Zumba sessions.',
      image: 'https://images.pexels.com/photos/6392833/pexels-photo-6392833.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      icon: FaUserTie,
      title: 'Personal Training',
      description: 'One-on-one coaching tailored to your specific fitness goals.',
      image: 'https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    },
    {
      icon: FaFire,
      title: 'Functional Fitness',
      description: 'Train movements that enhance everyday activities and performance.',
      image: 'https://images.pexels.com/photos/3838381/pexels-photo-3838381.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      icon: FaBolt,
      title: 'CrossFit',
      description: 'High-intensity functional training for peak athletic performance.',
      image: 'https://images.pexels.com/photos/2261483/pexels-photo-2261483.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
    {
      icon: FaMedal,
      title: 'Bodybuilding Coaching',
      description: 'Expert guidance for competitive bodybuilding and physique development.',
      image: 'https://images.pexels.com/photos/3836831/pexels-photo-3836831.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    },
  ];

  return (
    <section id="services" className="py-20 bg-[#1F1F1F] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#E50914]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-[#FF4D4D]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat']">
            Our <span className="text-[#E50914]">Services</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive fitness solutions designed to meet all your training needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Image Background */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                <div className="absolute inset-0 bg-[#E50914]/0 group-hover:bg-[#E50914]/20 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-300 group-hover:-translate-y-2">
                <div className="inline-block p-3 bg-[#E50914] rounded-lg mb-3 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="text-2xl text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white font-['Montserrat']">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {service.description}
                </p>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
