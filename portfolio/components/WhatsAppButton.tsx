'use client';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/917585999923"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-5 py-3 rounded-full shadow-2xl transition-all backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{ y: [0, -10, 0] }}
      transition={{ 
        duration: 2, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
    >
      <div className="bg-green-500 p-2 rounded-full shadow-lg">
        <MessageCircle size={20} className="text-white" />
      </div>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-600 font-bold tracking-wide">
        WhatsApp
      </span>
    </motion.a>
  );
}
