
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ChevronRight } from 'lucide-react';

interface Props {
  onComplete: () => void;
  name: string;
}

const LoveLetter: React.FC<Props> = ({ onComplete, name }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 bg-neutral-950 flex items-center justify-center p-6 overflow-y-auto"
    >
      {!isOpen ? (
        <motion.div 
          whileHover={{ scale: 1.05 }}
          onClick={() => setIsOpen(true)}
          className="cursor-pointer flex flex-col items-center"
        >
          <div className="relative w-72 h-48 bg-amber-50 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center border-t-[40px] border-amber-100">
            <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
               <Mail size={48} className="text-red-600 mb-2" />
               <p className="font-cursive text-2xl text-neutral-800">For {name}</p>
            </div>
          </div>
          <p className="mt-8 text-amber-500 font-serif text-lg animate-bounce">Click to open my heart</p>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-[#fdfaf1] p-8 md:p-12 rounded-lg shadow-2xl relative border border-amber-200"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-red-800 rounded-t-lg"></div>
          
          <div className="font-cursive text-3xl md:text-4xl text-neutral-800 mb-6">My Dearest {name},</div>
          
          <div className="font-serif text-lg md:text-xl text-neutral-700 leading-loose space-y-6 overflow-y-auto max-h-[60vh] pr-4">
            <p>From the first moment our paths crossed, my life took on colors I never knew existed. You are the laughter in my quiet moments and the strength in my challenges.</p>
            
            <p>Every shared glance, every whispered secret, and every dream we've woven together has led us to this very moment. You are my home, my peace, and my greatest adventure.</p>
            
            <p>I look back at our journey and I realize that the best parts of me are the parts that love you. I want to continue this beautiful story for the rest of my days.</p>
            
            <p className="text-right italic mt-8">— Yours Forever</p>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            onClick={onComplete}
            className="mt-12 w-full py-4 bg-red-800 text-white font-serif text-xl rounded-full hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
          >
            I have one more question... <ChevronRight />
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default LoveLetter;
