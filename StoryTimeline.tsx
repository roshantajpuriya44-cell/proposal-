
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Heart, Calendar, Camera, ChevronDown } from 'lucide-react';
import { TimelineEvent } from '../types';

interface Props {
  onComplete: () => void;
}

const events: TimelineEvent[] = [
  {
    title: "The First Glimpse",
    date: "A Day to Remember",
    description: "The moment our eyes met, and the world slowed down. I knew then that my life was about to change.",
    image: "https://picsum.photos/seed/love1/800/600"
  },
  {
    title: "First Magical Date",
    date: "Shared Laughter",
    description: "Café conversations turned into hours of laughter. Every second felt like a lifetime of joy.",
    image: "https://picsum.photos/seed/love2/800/600"
  },
  {
    title: "Building Our World",
    date: "Growing Together",
    description: "Through every high and low, we grew stronger. You became my anchor and my greatest adventure.",
    image: "https://picsum.photos/seed/love3/800/600"
  },
  {
    title: "Current Chapter",
    date: "Still Falling",
    description: "Every morning I wake up and choose you again. Our love story is my favorite book to read.",
    image: "https://picsum.photos/seed/love4/800/600"
  }
];

const StoryTimeline: React.FC<Props> = ({ onComplete }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 min-h-screen py-20 px-4 md:px-0 bg-black/90"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl text-amber-500 mb-4"
          >
            Our Love Story
          </motion.h2>
          <div className="w-24 h-px bg-amber-500/50 mx-auto"></div>
        </div>

        <div className="relative border-l border-amber-500/30 ml-4 md:ml-auto md:mr-auto space-y-12">
          {events.map((event, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="relative pl-10 group"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-amber-500 shadow-[0_0_10px_#d4af37] group-hover:scale-150 transition-transform"></div>
              
              <div className="grid md:grid-cols-2 gap-8 bg-neutral-900/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm group-hover:border-amber-500/30 transition-all">
                <div>
                  <div className="flex items-center gap-2 text-amber-500 mb-2 font-mono uppercase tracking-widest text-xs">
                    <Calendar size={12} />
                    {event.date}
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-4">{event.title}</h3>
                  <p className="text-neutral-400 leading-relaxed mb-4">{event.description}</p>
                </div>
                <div className="overflow-hidden rounded-xl h-48 md:h-full">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 text-center"
        >
          <button 
            onClick={onComplete}
            className="font-serif text-xl text-amber-500 hover:text-white flex items-center gap-2 mx-auto animate-bounce"
          >
            Continue the Magic <ChevronDown />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StoryTimeline;
