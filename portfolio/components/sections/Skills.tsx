
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const skillLogos = [
  { name: "Next.js", src: "/logos/nextjs.svg" },
  { name: "Firebase", src: "/logos/firebase.svg" },
  { name: "Supabase", src: "/logos/supabase.svg" },
  { name: "Tailwind CSS", src: "/logos/tailwindcss.svg" },
  { name: "n8n Automation", src: "/logos/n8n.svg" },
  { name: "Capacitor", src: "/logos/capacitor.svg" },
];

const skills = [
  { name: "Next.js", percentage: 95 },
  { name: "React", percentage: 90 },
  { name: "Node.js", percentage: 85 },
  { name: "Tailwind CSS", percentage: 98 },
  { name: "Firebase", percentage: 88 },
  { name: "Supabase", percentage: 85 },
  { name: "n8n Automation", percentage: 92 },
  { name: "PostgreSQL", percentage: 80 },
];

export default function Skills() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="py-24 bg-[var(--background)]"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center text-[var(--foreground)] tracking-tight"> Technical Proficiency</h2>
        
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-8 max-w-5xl mx-auto">
          {skills.map((skill, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex justify-between items-end">
                <p className="text-sm uppercase tracking-widest font-bold text-[var(--foreground)]">{skill.name}</p>
                <p className="text-xs font-bold text-[var(--primary)]">{skill.percentage}%</p>
              </div>
              <div className="h-2 w-full bg-[var(--primary)]/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: idx * 0.1 }}
                  className="h-full bg-[var(--primary)] rounded-full"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-12 items-center justify-center max-w-5xl mx-auto opacity-50">
          {skillLogos.map((skill, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <Image src={skill.src} alt={skill.name} width={40} height={40} className="grayscale filter mb-2" />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
