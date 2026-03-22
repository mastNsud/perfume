"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-emerald-900">
      {/* Background Video (Distillation Steam Placeholder) */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
        src="https://cdn.pixabay.com/video/2021/08/04/83863-584742491_large.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      
      {/* Progressive Blur Overlay */}
      <div className="absolute inset-0 bg-emerald-900/30 backdrop-blur-[2px] bg-gradient-to-b from-transparent via-emerald-900/50 to-emerald-900/90" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-sand-500 mb-6 drop-shadow-xl tracking-wide"
        >
          Kannauj Luxury
          <br />
          <span className="text-gold-500 italic mt-2 inline-block">Perfumes</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          className="text-lg md:text-xl text-sand-500/90 max-w-2xl font-sans mb-10 font-light"
        >
          Discover the ancient art of Deg-Bhapka distillation. Authentic, opulent fragrances crafted with centuries of Indian heritage.
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 bg-gold-500 text-emerald-900 font-sans font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-gold-500/90 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
        >
          Discover Your Scent
        </motion.button>
      </div>
    </div>
  );
}
