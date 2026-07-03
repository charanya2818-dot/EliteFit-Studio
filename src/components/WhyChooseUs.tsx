import { motion } from 'framer-motion';
import { FaUserGraduate, FaClipboardList, FaAppleAlt, FaHeartbeat, FaDumbbell, FaFire, FaUsers, FaMoneyBillWave } from 'react-icons/fa';

const WhyChooseUs = () => {
  const features = [
    {
      icon: FaUserGraduate,
      title: 'Certified Trainers',
      description: 'Expert coaches with international certifications to guide you.',
    },
    {
      icon: FaClipboardList,
      title: 'Personalized Workout Plans',
      description: 'Custom fitness programs tailored to your goals and needs.',
    },
    {
      icon: FaAppleAlt,
      title: 'Nutrition Guidance',
      description: 'Professional diet plans to complement your training.',
    },
    {
      icon: FaHeartbeat,
      title: 'Cardio Zone',
      description: 'State-of-the-art cardio equipment for optimal results.',
    },
    {
      icon: FaDumbbell,
      title: 'Strength Training',
      description: 'Premium weights and machines for muscle building.',
    },
    {
      icon: FaFire,
      title: 'CrossFit',
      description: 'High-intensity functional training for peak performance.',
    },
    {
      icon: FaUsers,
      title: 'Group Classes',
      description: 'Energizing group sessions for motivation and fun.',
    },
    {
      icon: FaMoneyBillWave,
      title: 'Affordable Membership',
      description: 'Flexible pricing plans that fit your budget.',
    },
  ];

  return (
    <section className="py-20 bg-[#1F1F1F] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#E50914]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FF4D4D]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat']">
            Why Choose <span className="text-[#E50914]">Us?</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Experience the difference with our comprehensive fitness solutions designed for your success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-xl relative overflow-hidden group cursor-pointer"
            >
              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#E50914] to-[#FF4D4D] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="inline-block p-4 bg-[#0A0A0A] rounded-lg mb-4 group-hover:bg-[#E50914] transition-colors duration-300">
                  <feature.icon className="text-3xl text-[#E50914] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white font-['Montserrat']">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#E50914]/20 rounded-bl-full transform translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
