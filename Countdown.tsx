
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

const Countdown: React.FC<Props> = ({ onComplete }) => {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count === 0) {
      const timer = setTimeout(onComplete, 1000);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setCount(count - 1), 1500);
    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 bg-black flex flex-col items-center justify-center text-center px-4"
    >
      <motion.h2
        key={`text-${count}`}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="font-serif text-4xl text-amber-500 mb-12 tracking-widest uppercase"
      >
        {count > 0 ? "A Surprise Awaits You..." : "Everything Changes Now..."}
      </motion.h2>

      <AnimatePresence mode="wait">
        {count > 0 && (
          <motion.div
            key={count}
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 4, opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 0.8 }}
            className="font-serif text-[15rem] md:text-[25rem] font-bold text-white gold-glow"
          >
            {count}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {count === 0 && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="w-full h-full bg-white absolute inset-0 z-40"
             transition={{ duration: 0.2 }}
           />
        )}
      </div>
    </motion.div>
  );
};

export default Countdown;
