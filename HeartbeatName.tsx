
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onComplete: () => void;
  name: string;
}

const HeartbeatName: React.FC<Props> = ({ onComplete, name }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex items-center justify-center min-h-screen bg-black"
    >
      <div className="relative text-center">
        {/* Glow effect back */}
        <div className="absolute inset-0 blur-[100px] bg-red-600/30 scale-150 animate-pulse rounded-full"></div>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative"
        >
          <h1 className="font-serif text-7xl md:text-9xl font-bold text-white mb-2 gold-glow">
            {name}
          </h1>
          <p className="font-cursive text-4xl md:text-6xl text-amber-500 mt-4 animate-heartbeat">
            Forever Yours ❤️
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HeartbeatName;
