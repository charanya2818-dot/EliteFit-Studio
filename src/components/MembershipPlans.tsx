import { motion } from 'framer-motion';
import { FaCheck, FaStar } from 'react-icons/fa';

const MembershipPlans = () => {
  const plans = [
    {
      name: 'Basic',
      price: '999',
      popular: false,
      features: [
        'Gym Access',
        'Locker Facility',
        'Free WiFi',
        'Basic Equipment',
      ],
      color: 'from-gray-700 to-gray-900',
    },
    {
      name: 'Standard',
      price: '1999',
      popular: false,
      features: [
        'Everything in Basic',
        'Group Classes',
        'Trainer Support',
        'Nutrition Consultation',
        'Steam & Sauna',
      ],
      color: 'from-[#E50914] to-[#8B0000]',
    },
    {
      name: 'Premium',
      price: '3499',
      popular: true,
      features: [
        'Everything Included',
        'Personal Trainer',
        'Custom Nutrition Plan',
        'Unlimited Classes',
        'Priority Support',
        'Guest Passes',
      ],
      color: 'from-[#FF4D4D] to-[#E50914]',
    },
  ];

  return (
    <section id="membership" className="py-20 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, #E50914 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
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
            Membership <span className="text-[#E50914]">Plans</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Choose the perfect plan that fits your fitness goals and budget.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={`relative overflow-hidden rounded-3xl ${
                plan.popular ? 'transform md:scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 right-0 z-20">
                  <div className="bg-[#E50914] text-white px-4 py-2 rounded-bl-2xl font-bold flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className={`glass p-8 h-full relative overflow-hidden ${plan.popular ? 'border-2 border-[#E50914]' : ''}`}>
                {/* Background Gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${plan.color} opacity-20 rounded-full blur-2xl`} />

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2 font-['Montserrat']">{plan.name}</h3>
                  <div className="flex items-baseline mb-6">
                    <span className="text-5xl font-bold text-[#E50914]">₹{plan.price}</span>
                    <span className="text-gray-400 ml-2">/month</span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="p-1 bg-[#E50914]/20 rounded-full mt-1">
                          <FaCheck className="text-[#E50914] text-xs" />
                        </div>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 rounded-full font-bold transition-all ${
                      plan.popular
                        ? 'bg-[#E50914] text-white hover:bg-[#FF4D4D] shadow-lg shadow-[#E50914]/50'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    Get Started
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400">
            All plans include a <span className="text-[#E50914] font-semibold">7-day free trial</span>. No credit card required.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default MembershipPlans;
