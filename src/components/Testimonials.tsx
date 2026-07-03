import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonials = [
    {
      name: 'David Johnson',
      role: 'Business Executive',
      image: 'https://images.pexels.com/photos/3838335/pexels-photo-3838335.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      rating: 5,
      text: 'I lost 15kg in just 6 months! The trainers at EliteFit are incredibly supportive and knowledgeable. Best decision I ever made for my health.',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Yoga Enthusiast',
      image: 'https://images.pexels.com/photos/4662326/pexels-photo-4662326.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      rating: 5,
      text: 'Best trainers and amazing atmosphere. The yoga classes have transformed my life. I feel stronger, more flexible, and mentally balanced.',
    },
    {
      name: 'Rahul Sharma',
      role: 'Software Engineer',
      image: 'https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      rating: 5,
      text: 'The equipment is top quality and the facilities are always clean. The 24/7 access fits perfectly with my schedule. Highly recommended!',
    },
    {
      name: 'Emily Chen',
      role: 'Marketing Manager',
      image: 'https://images.pexels.com/photos/6392833/pexels-photo-6392833.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      rating: 5,
      text: 'The personalized training program helped me achieve goals I never thought possible. The community here is incredibly motivating!',
    },
    {
      name: 'Michael Torres',
      role: 'CrossFit Athlete',
      image: 'https://images.pexels.com/photos/2261483/pexels-photo-2261483.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      rating: 5,
      text: 'Elite trainers, elite facilities, elite results. The CrossFit program is world-class and the coaches push you to be your best.',
    },
  ];

  const next = () => {
    setDirection(1);
    setCurrent((current + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, testimonials.length]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <section className="py-20 bg-[#1F1F1F] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#E50914]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#FF4D4D]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat']">
            What Our <span className="text-[#E50914]">Members Say</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Don't just take our word for it. Hear from our satisfied members.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="glass p-8 md:p-12 rounded-3xl"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Image */}
                <div className="relative flex-shrink-0">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#E50914]">
                    <img
                      src={testimonials[current].image}
                      alt={testimonials[current].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -top-2 -right-2 w-12 h-12 bg-[#E50914] rounded-full flex items-center justify-center">
                    <FaQuoteLeft className="text-white text-xl" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  {/* Stars */}
                  <div className="flex gap-1 justify-center md:justify-start mb-4">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <FaStar key={i} className="text-[#E50914] text-xl" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                    "{testimonials[current].text}"
                  </p>

                  {/* Author */}
                  <div>
                    <h4 className="text-xl font-bold text-white font-['Montserrat']">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-[#E50914] font-medium">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-12 h-12 bg-[#E50914] rounded-full flex items-center justify-center text-white hover:bg-[#FF4D4D] transition-colors"
            >
              <FaChevronLeft />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-12 h-12 bg-[#E50914] rounded-full flex items-center justify-center text-white hover:bg-[#FF4D4D] transition-colors"
            >
              <FaChevronRight />
            </motion.button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > current ? 1 : -1);
                  setCurrent(index);
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === current ? 'bg-[#E50914] w-8' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
