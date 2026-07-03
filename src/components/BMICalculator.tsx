import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWeight, FaRuler, FaCalculator } from 'react-icons/fa';

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    if (height && weight) {
      const heightInMeters = parseFloat(height) / 100;
      const weightInKg = parseFloat(weight);
      const bmiValue = weightInKg / (heightInMeters * heightInMeters);
      setBmi(parseFloat(bmiValue.toFixed(1)));

      if (bmiValue < 18.5) {
        setCategory('Underweight');
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setCategory('Normal');
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setCategory('Overweight');
      } else {
        setCategory('Obese');
      }
    }
  };

  const getCategoryColor = () => {
    switch (category) {
      case 'Underweight':
        return 'text-blue-400';
      case 'Normal':
        return 'text-green-400';
      case 'Overweight':
        return 'text-yellow-400';
      case 'Obese':
        return 'text-red-400';
      default:
        return 'text-white';
    }
  };

  const resetCalculator = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
  };

  return (
    <section className="py-20 bg-[#1F1F1F] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E50914]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FF4D4D]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat']">
            BMI <span className="text-[#E50914]">Calculator</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Calculate your Body Mass Index to understand your health status.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Calculator */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl"
          >
            <div className="space-y-6">
              {/* Height Input */}
              <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 font-medium">
                  <FaRuler className="text-[#E50914]" />
                  Height (cm)
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Enter your height"
                  className="w-full bg-[#0A0A0A] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors"
                />
              </div>

              {/* Weight Input */}
              <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 font-medium">
                  <FaWeight className="text-[#E50914]" />
                  Weight (kg)
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Enter your weight"
                  className="w-full bg-[#0A0A0A] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#E50914] transition-colors"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={calculateBMI}
                  className="flex-1 bg-[#E50914] text-white px-6 py-3 rounded-full font-bold hover:bg-[#FF4D4D] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#E50914]/50"
                >
                  <FaCalculator />
                  Calculate
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetCalculator}
                  className="px-6 py-3 rounded-full font-bold bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  Reset
                </motion.button>
              </div>
            </div>

            {/* Result */}
            {bmi !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mt-8 p-6 bg-[#0A0A0A] rounded-2xl text-center"
              >
                <p className="text-gray-400 mb-2">Your BMI</p>
                <div className="text-6xl font-bold text-[#E50914] mb-4 font-['Montserrat']">
                  {bmi}
                </div>
                <div className={`text-2xl font-bold ${getCategoryColor()} mb-2`}>
                  {category}
                </div>
                <p className="text-gray-400 text-sm">
                  {category === 'Normal' && 'You have a healthy body weight. Keep it up!'}
                  {category === 'Underweight' && 'You may need to gain some weight. Consult a nutritionist.'}
                  {category === 'Overweight' && 'Consider a balanced diet and regular exercise.'}
                  {category === 'Obese' && 'We recommend consulting with our fitness experts.'}
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* BMI Chart */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-6 font-['Montserrat']">
              BMI Categories
            </h3>
            <div className="space-y-4">
              {[
                { range: 'Below 18.5', category: 'Underweight', color: 'bg-blue-500' },
                { range: '18.5 - 24.9', category: 'Normal', color: 'bg-green-500' },
                { range: '25.0 - 29.9', category: 'Overweight', color: 'bg-yellow-500' },
                { range: '30.0 and Above', category: 'Obese', color: 'bg-red-500' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-[#0A0A0A] rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${item.color}`} />
                    <span className="font-medium">{item.category}</span>
                  </div>
                  <span className="text-gray-400">{item.range}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-[#E50914]/10 border border-[#E50914]/30 rounded-xl">
              <h4 className="font-bold mb-2 text-[#E50914]">Note:</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                BMI is a general indicator and may not account for muscle mass, bone density, and other factors.
                For a comprehensive health assessment, consult our fitness experts.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
