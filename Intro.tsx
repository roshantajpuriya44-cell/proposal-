
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onComplete: () => void;
  name: string;
}

const Intro: React.FC<Props> = ({ onComplete, name }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 8000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const phrases = [
    `Hey ${name}...`,
    "Today is not just your birthday...",
    "It’s the day my heart chose you ❤️",
    "🎉 Happy Birthday My Love 🎉"
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center bg-black px-6"
    >
      <div className="max-w-3xl space-y-20">
        {phrases.map((text, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              y: [30, 0, 0, -30],
              transition: { 
                delay: i * 2, 
                duration: 2.5,
                times: [0, 0.2, 0.8, 1]
              }
            }}
            className={`font-serif text-2xl md:text-4xl italic text-neutral-200 ${i === phrases.length - 1 ? 'text-amber-500 font-bold not-italic' : ''}`}
          >
            {text}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
};

export default Intro;
