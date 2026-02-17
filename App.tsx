
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, Volume2, VolumeX, ChevronRight, Mail, Star, Share2 } from 'lucide-react';
import { AppStage } from './types';
import Landing from './components/Landing';
import Intro from './components/Intro';
import HeartbeatName from './components/HeartbeatName';
import StoryTimeline from './components/StoryTimeline';
import MemoryCinema from './components/MemoryCinema';
import Countdown from './components/Countdown';
import LoveLetter from './components/LoveLetter';
import Proposal from './components/Proposal';
import PromisePage from './components/PromisePage';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.LANDING);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Configuration - User can customize these
  const partnerName = "My Love"; // Default, could be personalized
  
  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextStage = () => {
    const stages = Object.values(AppStage);
    const currentIndex = stages.indexOf(stage);
    if (currentIndex < stages.length - 1) {
      setStage(stages[currentIndex + 1]);
    }
  };

  const startExperience = () => {
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play blocked", e));
    }
    setStage(AppStage.INTRO);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black selection:bg-red-900 selection:text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-black to-black"></div>
      </div>

      {/* Global Audio Element */}
      <audio 
        ref={audioRef} 
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3" // Romantic piano placeholder
      />

      {/* Music Control Overlay */}
      {stage !== AppStage.LANDING && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={toggleMusic}
          className="fixed bottom-6 right-6 z-50 p-3 bg-black/50 backdrop-blur-md border border-gold-500/30 rounded-full text-yellow-500 hover:scale-110 transition-transform shadow-lg"
        >
          {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </motion.button>
      )}

      {/* Content Sections */}
      <AnimatePresence mode="wait">
        {stage === AppStage.LANDING && (
          <Landing key="landing" onStart={startExperience} name={partnerName} />
        )}
        {stage === AppStage.INTRO && (
          <Intro key="intro" onComplete={nextStage} name={partnerName} />
        )}
        {stage === AppStage.HEARTBEAT && (
          <HeartbeatName key="heartbeat" onComplete={nextStage} name={partnerName} />
        )}
        {stage === AppStage.STORY && (
          <StoryTimeline key="story" onComplete={nextStage} />
        )}
        {stage === AppStage.CINEMA && (
          <MemoryCinema key="cinema" onComplete={nextStage} />
        )}
        {stage === AppStage.COUNTDOWN && (
          <Countdown key="countdown" onComplete={nextStage} />
        )}
        {stage === AppStage.LETTER && (
          <LoveLetter key="letter" onComplete={nextStage} name={partnerName} />
        )}
        {stage === AppStage.PROPOSAL && (
          <Proposal key="proposal" onComplete={nextStage} name={partnerName} />
        )}
        {stage === AppStage.PROMISE && (
          <PromisePage key="promise" name={partnerName} />
        )}
      </AnimatePresence>

      {/* Global Particles */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              y: '110vh', 
              x: `${Math.random() * 100}vw` 
            }}
            animate={{ 
              opacity: [0, 0.5, 0], 
              y: '-10vh',
              transition: { 
                duration: 10 + Math.random() * 10, 
                repeat: Infinity, 
                delay: Math.random() * 10 
              } 
            }}
            className="absolute"
          >
            <Heart size={8 + Math.random() * 8} className="text-red-600/20 fill-red-600/10" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default App;
