
import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface Props {
  onStart: () => void;
  name: string;
}

const Landing: React.FC<Props> = ({ onStart, name }) => {
  return (
    <motion.div 
      exit={{ opacity: 0, scale: 1.1 }}
      className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="mb-8"
      >
        <div className="w-24 h-24 mb-6 mx-auto bg-gradient-to-tr from-red-600 to-amber-500 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.5)]">
          <Heart className="text-white fill-white animate-pulse" size={40} />
        </div>
        <h2 className="font-serif text-amber-500 text-xl tracking-[0.3em] uppercase mb-2">Private Invitation</h2>
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-neutral-500">
          A Journey of Love
        </h1>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={onStart}
        className="group relative px-12 py-4 bg-transparent border border-amber-500/50 rounded-full overflow-hidden transition-all hover:border-amber-500"
      >
        <span className="relative z-10 font-serif text-amber-400 text-lg group-hover:text-white transition-colors">
          Enter Our Story
        </span>
        <div className="absolute inset-0 bg-amber-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
      </motion.button>
      
      <p className="mt-8 text-neutral-500 text-sm tracking-widest uppercase animate-pulse">
        Best experienced with sound
      </p>
    </motion.div>
  );
};

export default Landing;
