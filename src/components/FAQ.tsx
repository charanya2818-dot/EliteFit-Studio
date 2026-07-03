import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Can I cancel my membership anytime?',
      answer: 'Yes, you can cancel your membership at any time with 30 days notice. We have a flexible cancellation policy with no hidden fees. Simply contact our support team or visit the front desk to initiate the cancellation process.',
    },
    {
      question: 'Are personal trainers available?',
      answer: 'Absolutely! We have a team of certified personal trainers available for one-on-one sessions. You can book sessions through our app or at the front desk. Personal training is included in our Premium membership or available as an add-on for other plans.',
    },
    {
      question: 'What are your gym timings?',
      answer: 'EliteFit Studio is open 24/7, 365 days a year! Our fully staffed hours are from 5:00 AM to 11:00 PM on weekdays and 6:00 AM to 10:00 PM on weekends. Outside these hours, you can access the gym using your member key card.',
    },
    {
      question: 'Do you offer a free trial?',
      answer: 'Yes! We offer a 7-day free trial for all new members. This gives you full access to our facilities, equipment, and select group classes. No credit card is required to start your trial. Come experience the EliteFit difference!',
    },
    {
      question: 'Is parking available?',
      answer: 'Yes, we provide complimentary parking for all our members. We have a secure parking facility with over 100 spaces, including designated spots for bikes and electric vehicle charging stations.',
    },
    {
      question: 'What should I bring to my first visit?',
      answer: 'For your first visit, bring comfortable workout clothes, athletic shoes, a water bottle, and a towel. We provide complimentary towels, but many members prefer to bring their own. Lockers are available to store your belongings securely.',
    },
    {
      question: 'Do you have shower facilities?',
      answer: 'Yes! We have modern shower facilities and locker rooms for both men and women. Each includes complimentary toiletries, hair dryers, and secure storage. Our Premium and Standard members also have access to our steam and sauna facilities.',
    },
    {
      question: 'Can I bring a guest?',
      answer: 'Premium members receive 4 guest passes per month. Standard and Basic members can purchase guest passes at the front desk for ₹200 per visit. All guests must be 18+ and sign a waiver before their visit.',
    },
  ];

  return (
    <section className="py-20 bg-[#1F1F1F] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-[#E50914]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-72 h-72 bg-[#FF4D4D]/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat']">
            Frequently Asked <span className="text-[#E50914]">Questions</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Got questions? We've got answers. Find everything you need to know about EliteFit Studio.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-lg text-white pr-4">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 w-8 h-8 bg-[#E50914] rounded-full flex items-center justify-center">
                  {openIndex === index ? (
                    <FaMinus className="text-white text-sm" />
                  ) : (
                    <FaPlus className="text-white text-sm" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center glass p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold mb-3 font-['Montserrat']">
            Still Have Questions?
          </h3>
          <p className="text-gray-400 mb-6">
            Our team is here to help. Contact us anytime and we'll get back to you within 24 hours.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#E50914] text-white px-8 py-3 rounded-full font-bold hover:bg-[#FF4D4D] transition-colors shadow-lg shadow-[#E50914]/50"
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
