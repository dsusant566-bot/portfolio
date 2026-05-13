'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle } from 'lucide-react';

const InquiryModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [service, setService] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', details: '' });

  useEffect(() => {
    const handleOpen = (event: any) => {
      if (event.detail && event.detail.service) {
        setService(event.detail.service);
        setIsOpen(true);
      }
    };
    window.addEventListener('open-inquiry-modal', handleOpen);
    return () => window.removeEventListener('open-inquiry-modal', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // এখানে message: formData.details যোগ করা হয়েছে যাতে undefined না আসে
      await fetch('https://script.google.com/macros/s/AKfycbyxVC42ylfl6HPXsPuxNmx9WnLgn-EdMplbRmcxQe8SMoIvwYdzjqKBveVOujE6xcEG/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: formData.name,
          phone: formData.phone,
          message: formData.details, // Apps script সাধারণত এই নামটা খোঁজে
          details: formData.details, // ব্যাকআপ হিসেবে এটাও থাকবে
          service: service 
        }),
      });
      alert('Inquiry sent successfully!');
      setIsOpen(false);
    } catch (error) {
      alert('Failed to send inquiry.');
    }
  };

  const handleWhatsApp = () => {
    const text = `Hi, I am interested in ${service}.\nName: ${formData.name}\nPhone: ${formData.phone}\nDetails: ${formData.details}`;
    window.open(`https://wa.me/919733335466?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-zinc-900 border border-zinc-700 p-8 rounded-3xl w-full max-w-md relative text-white"
        >
          <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
          
          <h3 className="text-2xl font-bold mb-2 tracking-tight">Expert Consultation</h3>
          <p className="text-zinc-400 mb-6 text-sm">Service: <span className="text-blue-400 font-bold">{service}</span></p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              type="text" 
              placeholder="Full Name" 
              required 
              className="w-full p-4 bg-zinc-800/50 rounded-xl border border-zinc-700 focus:border-blue-500 outline-none text-white" 
              onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
            />
            
            <input 
              type="tel" 
              placeholder="Phone Number" 
              required 
              className="w-full p-4 bg-zinc-800/50 rounded-xl border border-zinc-700 focus:border-blue-500 outline-none text-white" 
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
            />
            
            <textarea 
              placeholder="Describe your requirement..." 
              required 
              className="w-full p-4 bg-zinc-800/50 rounded-xl border border-zinc-700 focus:border-blue-500 outline-none h-28 text-white" 
              onChange={(e) => setFormData({ ...formData, details: e.target.value })} 
            />
            
            <div className="flex gap-4 pt-2">
              <button type="submit" className="flex-1 flex items-center justify-center gap-2 p-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-bold transition-all">
                <Send size={18} /> Submit
              </button>
              <button type="button" onClick={handleWhatsApp} className="flex-1 flex items-center justify-center gap-2 p-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 font-bold transition-all">
                <MessageCircle size={18} /> WhatsApp
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default InquiryModal;