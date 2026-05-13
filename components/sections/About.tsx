'use client';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="py-24 bg-[var(--background)]"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-8 text-[var(--foreground)] tracking-tight">Strategic Vision meets <span className="text-[var(--primary)]">Technical Excellence</span></h2>
            <div className="space-y-6">
              <p className="text-xl text-[var(--secondary)] leading-relaxed">
                With over <span className="font-bold text-[var(--foreground)]">14 years</span> of high-impact leadership across Telecom, EV, and Solar industries, I bring a unique strategic perspective to the digital world.
              </p>
              <p className="text-xl text-[var(--secondary)] leading-relaxed">
                As the Founder of <span className="font-bold text-[var(--foreground)]">Suronno Enterprises</span>, I bridge the gap between complex business requirements and cutting-edge technical implementation.
              </p>
            </div>
            <div className="mt-10 flex gap-10 border-t border-[var(--secondary)]/10 pt-10">
              <div>
                <p className="text-3xl font-bold text-[var(--foreground)]">14+</p>
                <p className="text-sm uppercase tracking-widest text-[var(--secondary)] font-bold">Years Exp.</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[var(--foreground)]">50+</p>
                <p className="text-sm uppercase tracking-widest text-[var(--secondary)] font-bold">Solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
