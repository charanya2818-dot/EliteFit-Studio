import { motion } from 'framer-motion';
import { FaDumbbell } from 'react-icons/fa';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-[#0A0A0A] flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="text-6xl text-[#E50914] mb-4 inline-block"
        >
          <FaDumbbell />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-white font-['Montserrat']"
        >
          EliteFit Studio
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ delay: 0.5, duration: 1 }}
          className="h-1 bg-[#E50914] mx-auto mt-4"
        />
      </motion.div>
    </div>
  );
};

export default Loader;
