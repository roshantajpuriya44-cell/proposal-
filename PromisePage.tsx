
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, Heart, MessageCircle } from 'lucide-react';

interface Props {
  name: string;
}

const PromisePage: React.FC<Props> = ({ name }) => {
  const [vows, setVows] = useState("I promise to love you, cherish you, and stand by your side through all the seasons of life. You are my forever.");

  const handleShare = () => {
    const text = `I just made a special proposal website for you! ❤️💍`;
    const url = window.location.href;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative z-10 min-h-screen flex flex-col items-center justify-center bg-black/95 p-6"
    >
      <div className="max-w-2xl w-full text-center">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <Heart className="text-red-600 fill-red-600 mx-auto mb-6" size={48} />
          <h2 className="font-serif text-3xl md:text-5xl text-amber-500 mb-8">My Promise To You</h2>
          
          <div className="relative p-8 bg-neutral-900/50 rounded-3xl border border-amber-500/20 backdrop-blur-md">
            <textarea
              value={vows}
              onChange={(e) => setVows(e.target.value)}
              className="w-full bg-transparent border-none text-neutral-200 font-serif text-xl md:text-2xl italic leading-relaxed text-center focus:ring-0 resize-none h-48"
            />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-black px-4 text-amber-500/50 font-serif text-xs uppercase tracking-widest">
              My Heart's Vows
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleShare}
            className="flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:scale-105 transition-transform"
          >
            <MessageCircle size={20} />
            Share on WhatsApp
          </button>
          
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Link copied to clipboard! Share the magic ❤️");
            }}
            className="flex items-center gap-3 px-8 py-4 bg-neutral-800 text-white rounded-full font-bold hover:bg-neutral-700 transition-colors"
          >
            <Share2 size={20} />
            Copy Link
          </button>
        </div>
        
        <p className="mt-20 text-neutral-600 font-serif italic text-sm">
          A Love Story Created Forever.
        </p>
      </div>
    </motion.div>
  );
};

export default PromisePage;
