'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Briefcase, DollarSign, Zap, X, Send, MessageCircle } from 'lucide-react';

const myServices = [
  {
    title: 'Web Development',
    description: 'Building fast, SEO-friendly, and scalable web applications.',
    icon: <Globe size={32} className="text-[var(--primary)]" />,
  },
  {
    title: 'Business Consulting',
    description: 'Leveraging 14+ years of expertise to scale your business operations.',
    icon: <Briefcase size={32} className="text-[var(--primary)]" />,
  },
  {
    title: 'Automation (n8n)',
    description: 'Streamlining business workflows with AI & intelligent automation.',
    icon: <Zap size={32} className="text-[var(--primary)]" />,
  },
];

const myAdvisors = [
  {
    title: 'Finance & Loans',
    description: 'Drawing on 14+ years of sales expertise, I provide expert guidance in **Finance** planning and investment strategies, as well as comprehensive consultancy for Home, Business, and Personal **Loans**, including processing support.',
    icon: <DollarSign size={32} className="text-[var(--primary)]" />,
  },
  {
    title: 'Property',
    description: 'Leveraging 14+ years of sales experience, I offer professional advice on real estate, **Property** resale, and wholesale development.',
    icon: <MessageCircle size={32} className="text-[var(--primary)]" />,
  },
];

const InquiryModal = ({ service, isOpen, onClose }: { service: string, isOpen: boolean, onClose: () => void }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', details: '' });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('https://script.google.com/macros/s/AKfycbyxVC42ylfl6HPXsPuxNmx9WnLgn-EdMplbRmcxQe8SMoIvwYdzjqKBveVOujE6xcEG/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: formData.name,
          phone: formData.phone,
          message: formData.details,
          service 
        }),
      });
      alert('Inquiry sent successfully!');
      onClose();
    } catch (error) {
      alert('Failed to send inquiry.');
    }
  };

  const handleWhatsApp = () => {
    const text = `Hi, I am interested in ${service}. 
    Name: ${formData.name}
    Phone: ${formData.phone}
    Details: ${formData.details}`;
    window.open(`https://wa.me/919733335466?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-700 p-8 rounded-2xl w-full max-w-md relative text-white">
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-400 hover:text-white"><X size={24} /></button>
        <h3 className="text-2xl font-bold mb-6">Inquiry: {service}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Full Name" required className="w-full p-3 bg-zinc-800 rounded-lg border border-zinc-700 text-white" onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <input type="tel" placeholder="Phone Number" required className="w-full p-3 bg-zinc-800 rounded-lg border border-zinc-700 text-white" onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          <textarea name="message" placeholder="Details/Amount" required className="w-full p-3 bg-zinc-800 rounded-lg border border-zinc-700 text-white h-24" onChange={(e) => setFormData({ ...formData, details: e.target.value })} />
          <div className="flex gap-4">
            <button type="submit" className="flex-1 flex items-center justify-center gap-2 p-3 bg-[var(--primary)] text-white rounded-lg hover:opacity-90 font-bold"><Send size={18} /> Submit</button>
            <button type="button" onClick={handleWhatsApp} className="flex-1 flex items-center justify-center gap-2 p-3 bg-green-600 text-white rounded-lg hover:opacity-90 font-bold"><MessageCircle size={18} /> WhatsApp</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="py-20 bg-[var(--background)]"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-8 text-center text-[var(--foreground)]">
          My Services
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          {myServices.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedService(service.title)}
              className="cursor-pointer p-8 bg-[var(--background)] border border-[var(--secondary)]/10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center h-full"
            >
              <div className="mb-6 p-4 bg-[var(--primary)]/5 rounded-xl text-[var(--primary)]">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-[var(--foreground)]">{service.title}</h3>
              <p className="text-[var(--secondary)] leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="text-4xl font-bold mb-8 text-center text-[var(--foreground)]">
          My Advisors
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {myAdvisors.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedService(service.title)}
              className="cursor-pointer p-8 bg-[var(--background)] border border-[var(--secondary)]/10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center h-full"
            >
              <div className="mb-6 p-4 bg-[var(--primary)]/5 rounded-xl text-[var(--primary)]">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-[var(--foreground)]">{service.title}</h3>
              <p className="text-[var(--secondary)] leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selectedService && (
          <InquiryModal service={selectedService} isOpen={!!selectedService} onClose={() => setSelectedService(null)} />
        )}
      </AnimatePresence>
    </motion.section>
  );
}
