
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

const memories = [
  { url: "https://picsum.photos/seed/mem1/1920/1080", caption: "Every moment with you..." },
  { url: "https://picsum.photos/seed/mem2/1920/1080", caption: "is a memory I cherish..." },
  { url: "https://picsum.photos/seed/mem3/1920/1080", caption: "Forever and always." },
  { url: "https://picsum.photos/seed/mem4/1920/1080", caption: "You are my magic ✨" }
];

const MemoryCinema: React.FC<Props> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= memories.length) {
      setTimeout(onComplete, 2000);
      return;
    }
    const timer = setTimeout(() => {
      setIndex(prev => prev + 1);
    }, 5000);
    return () => clearTimeout(timer);
  }, [index, onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-20 bg-black flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {index < memories.length && (
          <motion.div 
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <img 
              src={memories[index].url} 
              alt="Memory" 
              className="w-full h-full object-cover ken-burns"
            />
            <div className="absolute inset-x-0 bottom-20 z-20 text-center px-6">
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="font-serif text-3xl md:text-5xl text-white italic drop-shadow-2xl"
              >
                {memories[index].caption}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {index === memories.length && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center font-serif text-3xl text-amber-500"
        >
          Prepare for something special...
        </motion.div>
      )}
    </motion.div>
  );
};

export default MemoryCinema;
