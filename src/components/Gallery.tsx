import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    {
      url: 'https://images.pexels.com/photos/5714504/pexels-photo-5714504.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Weight Loss Transformation',
      category: 'Before & After',
    },
    {
      url: 'https://images.pexels.com/photos/5714349/pexels-photo-5714349.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Amazing Progress',
      category: 'Transformation',
    },
    {
      url: 'https://images.pexels.com/photos/32085339/pexels-photo-32085339.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Muscle Building',
      category: 'Bodybuilding',
    },
    {
      url: 'https://images.pexels.com/photos/29667299/pexels-photo-29667299.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Strength Gains',
      category: 'Transformation',
    },
    {
      url: 'https://images.pexels.com/photos/29773579/pexels-photo-29773579.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Peak Performance',
      category: 'Bodybuilding',
    },
    {
      url: 'https://images.pexels.com/photos/29667296/pexels-photo-29667296.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Dedicated Training',
      category: 'Transformation',
    },
  ];

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 50px, #E50914 50px, #E50914 51px)`,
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
            Transformation <span className="text-[#E50914]">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Real results from real people. See the amazing transformations achieved by our members.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(index)}
              className="relative overflow-hidden rounded-2xl cursor-pointer group h-80"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="inline-block px-3 py-1 bg-[#E50914] text-white text-xs font-bold rounded-full mb-2">
                  {image.category}
                </div>
                <h3 className="text-xl font-bold text-white font-['Montserrat']">
                  {image.title}
                </h3>
              </div>

              {/* View Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                <span className="text-white text-xl">+</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-12 h-12 bg-[#E50914] rounded-full flex items-center justify-center text-white hover:bg-[#FF4D4D] transition-colors z-10"
            >
              <FaTimes className="text-xl" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 w-12 h-12 bg-[#E50914] rounded-full flex items-center justify-center text-white hover:bg-[#FF4D4D] transition-colors z-10"
            >
              <FaArrowLeft className="text-xl" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 w-12 h-12 bg-[#E50914] rounded-full flex items-center justify-center text-white hover:bg-[#FF4D4D] transition-colors z-10"
            >
              <FaArrowRight className="text-xl" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[90vh]"
            >
              <img
                src={images[selectedImage].url}
                alt={images[selectedImage].title}
                className="w-full h-full object-contain rounded-lg"
              />
              <div className="text-center mt-4">
                <h3 className="text-2xl font-bold text-white font-['Montserrat']">
                  {images[selectedImage].title}
                </h3>
                <p className="text-gray-400 mt-2">{images[selectedImage].category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
