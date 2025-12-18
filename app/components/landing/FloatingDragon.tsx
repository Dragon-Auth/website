'use client';

import { motion } from 'motion/react';
// Import your local dragon outline component or image here
import DragonOutline from './DragonOutline'; 

export default function FloatingDragon() {
  return (
    <motion.div 
      className="fixed bottom-0 right-0 pointer-events-none z-0 opacity-20 mix-blend-screen"
      animate={{ 
        y: [0, -20, 0],
        rotate: [0, 5, 0] 
      }}
      transition={{ 
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut" 
      }}
    >
      <div className="w-[500px] h-[500px] relative">
         <DragonOutline />
      </div>
    </motion.div>
  );
}
