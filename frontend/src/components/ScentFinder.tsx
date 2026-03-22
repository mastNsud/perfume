"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCcw, Droplet } from "lucide-react";
import { useCart } from "@/store/useCart";

const questions = [
  {
    title: "Discover Your Essence",
    question: "What mood are you looking to evoke?",
    options: [
      { label: "Earthy & Grounding", value: "Mitti", icon: "🌱" },
      { label: "Floral & Romantic", value: "Rose", icon: "🌹" },
      { label: "Deep & Opulent", value: "Oudh", icon: "🪵" },
    ],
  },
  {
    title: "Refine Your Signature",
    question: "When do you plan to wear this scent?",
    options: [
      { label: "Daily Elegance", value: "light", icon: "☀️" },
      { label: "Evening Occasions", value: "intense", icon: "🌙" },
    ],
  }
];

export default function ScentFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const { addItem } = useCart();

  const handleSelect = async (val: string) => {
    const newAnswers = { ...answers, [step]: val };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setLoading(true);
      try {
        const baseNote = newAnswers[0];
        const res = await fetch(`http://localhost:1337/api/products?filters[Base_Notes][$contains]=${baseNote}&populate=*`);
        const data = await res.json();
        
        if (data && data.data && data.data.length > 0) {
          setResults(data.data);
        } else {
          // Fallback if DB is empty
          throw new Error("No products found");
        }
      } catch (err) {
        console.error(err);
        const baseNote = newAnswers[0];
        setResults([
          {
            documentId: Math.random().toString(),
            Name: `Royal ${baseNote} Attar`,
            Price: 2500,
            Description: `An authentic, opulent distillation of pure ${baseNote}. Perfect for your selected occasion.`,
            Top_Notes: "Spices",
            Base_Notes: baseNote
          }
        ]);
      } finally {
        setLoading(false);
      }
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setResults(null);
  };

  return (
    <section className="min-h-screen bg-sand-500 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-900 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gold-500 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl w-full z-10 relative">
        <div className="text-center mb-12">
          <Sparkles className="w-8 h-8 text-gold-500 mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-serif text-emerald-900 mb-4">Interactive Scent Finder</h2>
          <p className="text-lg text-emerald-900/70 font-sans max-w-2xl mx-auto">
            Let us guide you through our heritage collection to find the fragrance that resonates with your spirit.
          </p>
        </div>

        <div className="bg-background rounded-2xl shadow-2xl overflow-hidden border border-emerald-900/10 min-h-[400px] flex flex-col items-center justify-center p-8 md:p-12 relative">
          
          <AnimatePresence mode="wait">
            {!results && !loading && (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-full text-center"
              >
                <span className="text-gold-500 font-semibold tracking-widest text-sm uppercase mb-2 block animate-pulse">
                  Step {step + 1} of {questions.length}
                </span>
                <h3 className="text-3xl font-serif text-emerald-900 mb-8">{questions[step].question}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {questions[step].options.map((opt) => (
                    <motion.button
                      key={opt.value}
                      whileHover={{ scale: 1.02, y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelect(opt.value)}
                      className="flex flex-col items-center justify-center p-8 border border-emerald-900/20 rounded-xl hover:border-gold-500 hover:bg-gold-500/5 transition-all group"
                    >
                      <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">{opt.icon}</span>
                      <span className="font-sans font-medium text-emerald-900">{opt.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-emerald-900"
              >
                <Droplet className="w-12 h-12 text-gold-500 animate-bounce mb-4" />
                <h3 className="text-2xl font-serif">Distilling your perfect match...</h3>
              </motion.div>
            )}

            {results && !loading && (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="w-full text-center"
              >
                <h3 className="text-3xl font-serif text-emerald-900 mb-8">Your Curated Collection</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map((product) => (
                    <div key={product.documentId} className="bg-sand-500/20 p-6 rounded-xl border border-gold-500/30 text-left hover:shadow-lg transition-all">
                      <h4 className="text-xl font-serif text-emerald-900 mb-2">{product.Name}</h4>
                      <p className="text-sm font-sans text-emerald-900/80 mb-4 h-16 overflow-hidden">
                        {product.Description}
                      </p>
                      <div className="flex justify-between items-center mt-auto">
                        <span className="font-semibold text-emerald-900 font-sans">₹{product.Price}</span>
                        <button 
                          onClick={() => addItem({ documentId: product.documentId, Name: product.Name, Price: product.Price })}
                          className="px-4 py-2 bg-emerald-900 text-sand-500 rounded text-sm hover:bg-emerald-800 transition-colors"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={reset}
                  className="mt-12 flex items-center justify-center mx-auto space-x-2 text-emerald-900/60 hover:text-emerald-900 transition-colors font-sans"
                >
                  <RefreshCcw className="w-4 h-4" />
                  <span>Start over</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
