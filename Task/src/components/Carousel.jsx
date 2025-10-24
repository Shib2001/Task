import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiUser, FiMail, FiPhone, FiHome } from 'react-icons/fi';

const Carousel = ({ items, autoPlay = true, interval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === items.length - 1 ? 0 : prevIndex + 1
      );
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, items.length]);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? items.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === items.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Carousel Container */}
      <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="p-8"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* User Avatar */}
              <motion.div 
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl"
              >
                <FiUser className="w-16 h-16 text-white" />
              </motion.div>

              {/* User Information */}
              <div className="flex-1 text-center md:text-left">
                <motion.h3 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-3xl font-bold text-white mb-2"
                >
                  {items[currentIndex]?.name}
                </motion.h3>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-center md:justify-start text-gray-300">
                    <FiMail className="w-5 h-5 mr-3 text-indigo-400" />
                    <span>{items[currentIndex]?.email}</span>
                  </div>
                  
                  <div className="flex items-center justify-center md:justify-start text-gray-300">
                    <FiPhone className="w-5 h-5 mr-3 text-indigo-400" />
                    <span>{items[currentIndex]?.phone}</span>
                  </div>
                  
                  <div className="flex items-center justify-center md:justify-start text-gray-300">
                    <FiHome className="w-5 h-5 mr-3 text-indigo-400" />
                    <span>{items[currentIndex]?.company?.name || 'N/A'}</span>
                  </div>
                </motion.div>

                {/* Company Info */}
                {items[currentIndex]?.company?.catchPhrase && (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="mt-6 p-4 bg-gray-700/50 rounded-xl border border-gray-600/50"
                  >
                    <p className="text-sm text-gray-300 italic">
                      "{items[currentIndex]?.company?.catchPhrase}"
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-800/80 hover:bg-gray-700/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:text-indigo-400 transition-all duration-300 shadow-lg hover:shadow-xl z-10"
          aria-label="Previous slide"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-800/80 hover:bg-gray-700/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:text-indigo-400 transition-all duration-300 shadow-lg hover:shadow-xl z-10"
          aria-label="Next slide"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 space-x-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-indigo-500 scale-125'
                : 'bg-gray-600 hover:bg-gray-500'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="text-center mt-4">
        <span className="text-sm text-gray-400">
          {currentIndex + 1} of {items.length}
        </span>
      </div>
    </div>
  );
};

export default Carousel;
