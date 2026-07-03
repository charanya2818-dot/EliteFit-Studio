import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FaUsers, FaDumbbell, FaClock, FaAward } from 'react-icons/fa';

const Counter = ({ end, duration = 2 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
};

const About = () => {
  const stats = [
    {
      icon: FaAward,
      number: 10,
      suffix: '+',
      label: 'Professional Trainers',
      color: '#E50914',
    },
    {
      icon: FaUsers,
      number: 5000,
      suffix: '+',
      label: 'Active Members',
      color: '#FF4D4D',
    },
    {
      icon: FaDumbbell,
      number: 100,
      suffix: '+',
      label: 'Modern Equipment',
      color: '#E50914',
    },
    {
      icon: FaClock,
      number: 24,
      suffix: '/7',
      label: 'Open Hours',
      color: '#FF4D4D',
    },
  ];

  return (
    <section id="about" className="py-20 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, #E50914 2px, #E50914 4px)`,
          backgroundSize: '100% 40px'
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
            About <span className="text-[#E50914]">EliteFit Studio</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We are committed to helping you achieve your fitness goals with state-of-the-art facilities,
            expert trainers, and a supportive community. Transform your life with us today.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass p-8 rounded-2xl text-center relative overflow-hidden group"
            >
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#E50914]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="inline-block p-4 bg-[#1F1F1F] rounded-full mb-4">
                  <stat.icon className="text-4xl" style={{ color: stat.color }} />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2 text-white font-['Montserrat']">
                  <Counter end={stat.number} />
                  {stat.suffix}
                </div>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 glass p-8 md:p-12 rounded-3xl"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 font-['Montserrat']">
                Why Choose <span className="text-[#E50914]">EliteFit?</span>
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                At EliteFit Studio, we believe fitness is not just about physical transformation—it's about building
                confidence, discipline, and a healthier lifestyle. Our world-class facilities and certified trainers
                are dedicated to helping you reach your full potential.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Whether you're a beginner or an experienced athlete, we provide personalized training programs,
                nutritional guidance, and a motivating environment to ensure your success.
              </p>
            </div>
            <div className="relative h-64 md:h-full">
              <img
                src="https://images.pexels.com/photos/4853337/pexels-photo-4853337.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Gym Training"
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
