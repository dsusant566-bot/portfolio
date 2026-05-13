'use client';
import { motion } from 'framer-motion';

const timeline = [
  { year: '2010-2024', role: 'Sales & Business Leadership', company: 'Telecom, EV, Solar' },
  { year: '2024-Present', role: 'Founder & Tech Entrepreneur', company: 'Suronno Enterprises' },
];

export default function Timeline() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="py-20"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-center">Experience</h2>
        <div className="max-w-2xl mx-auto space-y-8">
          {timeline.map((item, idx) => (
            <motion.div key={idx} initial={{ x: -20 }} whileInView={{ x: 0 }} className="flex gap-4">
              <div className="font-bold text-blue-600">{item.year}</div>
              <div>
                <h4 className="font-bold">{item.role}</h4>
                <p className="text-gray-600">{item.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
