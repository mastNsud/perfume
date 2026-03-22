"use client";

import { useCart } from "@/store/useCart";
import { X, ShoppingBag } from "lucide-react";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, total, clearCart } = useCart();

  useEffect(() => {
    loadRazorpay();
  }, []);

  const handleCheckout = async () => {
    const res = await loadRazorpay();
    if (!res) {
      alert("Razorpay SDK failed to load. Please check your connection.");
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY || "rzp_test_dummy",
      amount: total * 100, // in paise
      currency: "INR",
      name: "Kannauj Luxury Perfumes",
      description: "Secure Checkout",
      handler: function (response: any) {
        alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
        clearCart();
        toggleCart();
      },
      prefill: {
        name: "Test Customer",
        email: "test@kannaujperfumes.com",
        contact: "9999999999",
      },
      theme: {
        color: "#043927",
      },
    };

    const paymentObject = new (window as any).Razorpay(options);
    paymentObject.open();
  };

  return (
    <>
      <button 
        onClick={toggleCart}
        className="fixed bottom-6 right-6 bg-emerald-900 text-sand-500 p-4 rounded-full shadow-2xl z-50 flex items-center justify-center hover:scale-105 transition-transform border border-gold-500/20"
      >
        <ShoppingBag className="w-6 h-6" />
        {items.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-gold-500 text-emerald-900 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {items.reduce((sum, i) => sum + i.quantity, 0)}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={toggleCart}
              className="fixed inset-0 bg-emerald-900/60 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: "100%" }} 
              animate={{ x: 0 }} 
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl z-50 flex flex-col border-l border-gold-500/20"
            >
              <div className="p-6 bg-emerald-900 text-sand-500 flex items-center justify-between">
                <h2 className="text-2xl font-serif">Your Collection</h2>
                <button onClick={toggleCart} className="hover:text-gold-500 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {items.length === 0 ? (
                  <div className="text-center text-emerald-900/60 mt-20">
                    <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="font-sans">Your cart is empty.</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.documentId} className="flex justify-between items-center border-b border-emerald-900/10 pb-4">
                      <div>
                        <h4 className="font-serif text-emerald-900 text-lg">{item.Name}</h4>
                        <span className="text-sm font-sans text-emerald-900/70">Qty: {item.quantity}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold text-emerald-900">₹{item.Price * item.quantity}</span>
                        <button onClick={() => removeItem(item.documentId)} className="text-red-500 hover:text-red-700">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="p-6 bg-sand-500/20 border-t border-gold-500/20">
                  <div className="flex justify-between items-center mb-6 font-serif">
                    <span className="text-xl text-emerald-900">Total</span>
                    <span className="text-2xl font-semibold text-emerald-900">₹{total}</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full py-4 bg-gold-500 text-emerald-900 font-bold font-sans rounded uppercase tracking-widest hover:bg-gold-600 transition-colors shadow-lg"
                  >
                    Checkout with Razorpay
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
