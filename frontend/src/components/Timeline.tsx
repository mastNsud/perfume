"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "The Copper Deg",
    description: "Hand-picked flowers are placed into traditional copper stills (Degs), a practice unchanged for centuries.",
    image: "https://images.unsplash.com/photo-1595186981156-ef2b34a6fc65"
  },
  {
    title: "The Bhapka Receiver",
    description: "The steam travels through a bamboo pipe into the receiver (Bhapka) resting in a cooling bath.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
  },
  {
    title: "Pure Distillation",
    description: "The essence is captured in a base of sandalwood oil, resulting in a rich, complex Attar.",
    image: "https://images.unsplash.com/photo-1629853372671-8408fd292261"
  }
];

export default function Timeline() {
  return (
    <section className="bg-emerald-900 py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-sand-500 mb-6 drop-shadow-md"
          >
            The Heritage of <span className="text-gold-500 italic">Deg-Bhapka</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-lg text-sand-500/80 font-sans max-w-2xl mx-auto font-light"
          >
            Witness the time-honored distillation process of Kannauj, the perfume capital of India.
          </motion.p>
        </div>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 w-full">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl shadow-emerald-900/50 group">
                  <img 
                    src={step.image} 
                    alt={step.title} 
                    className="w-full h-full object-cover mix-blend-overlay group-hover:scale-105 group-hover:mix-blend-normal transition-all duration-1000 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-transparent to-transparent opacity-80" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left z-10">
                <span className="text-gold-500 font-serif italic text-3xl mb-4 block">0{index + 1}.</span>
                <h3 className="text-3xl md:text-4xl font-serif text-sand-500 mb-6 tracking-wide">{step.title}</h3>
                <p className="text-sand-500/80 font-sans text-lg md:text-xl leading-relaxed font-light">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
