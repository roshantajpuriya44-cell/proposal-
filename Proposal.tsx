
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star } from 'lucide-react';
import confetti from 'https://cdn.skypack.dev/canvas-confetti';

interface Props {
  onComplete: () => void;
  name: string;
}

const Proposal: React.FC<Props> = ({ onComplete, name }) => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);

  const moveNoButton = () => {
    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 300;
    setNoPosition({ x, y });
  };

  const handleYes = () => {
    setIsAccepted(true);
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    setTimeout(onComplete, 8000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center px-4 overflow-hidden"
    >
      {/* Starry background */}
      <div className="absolute inset-0 z-0">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: Math.random() }}
            animate={{ opacity: [0.1, 1, 0.1] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity }}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%` 
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!isAccepted ? (
          <motion.div 
            key="question"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            className="relative z-10 text-center"
          >
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="mb-8"
            >
              <Heart size={80} className="text-red-600 fill-red-600 mx-auto drop-shadow-[0_0_20px_#dc2626]" />
            </motion.div>
            
            <h1 className="font-serif text-5xl md:text-7xl text-white mb-12 gold-glow leading-tight">
              {name},<br />
              <span className="text-amber-500 italic">Will You Be Mine Forever?</span>
            </h1>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <button
                onClick={handleYes}
                className="px-16 py-4 bg-gradient-to-r from-amber-500 to-amber-700 text-white font-serif text-2xl rounded-full hover:scale-110 transition-transform shadow-2xl"
              >
                YES! ❤️
              </button>
              
              <motion.button
                animate={{ x: noPosition.x, y: noPosition.y }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="px-12 py-3 bg-neutral-800 text-neutral-400 font-serif text-xl rounded-full border border-neutral-700"
              >
                No 😅
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="accepted"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            className="relative z-10 text-center"
          >
            <h1 className="font-cursive text-8xl md:text-[10rem] text-amber-500 mb-4 gold-glow">
              YES!
            </h1>
            <h2 className="font-serif text-4xl md:text-6xl text-white">
              I Love You Forever
            </h2>
            <div className="mt-12 flex justify-center gap-4">
               <Star className="text-amber-400 fill-amber-400 animate-spin" />
               <Heart className="text-red-600 fill-red-600 animate-pulse" size={40} />
               <Star className="text-amber-400 fill-amber-400 animate-spin" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Proposal;
