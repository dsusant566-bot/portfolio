'use client';
import { motion } from 'framer-motion';

import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'BongoBiz.com',
    description: 'A robust, high-traffic classified marketplace platform engineered with Next.js and PostgreSQL. Features complex search algorithms and seamless user-to-user transactions for resale and property.',
    link: 'https://bongobiz.com',
    tags: ['Next.js', 'PostgreSQL', 'Tailwind']
  },
  {
    title: 'Tools.BongoBiz.com',
    description: 'A sophisticated technical ecosystem offering AI-integrated utility services. Built with React, it features a dynamic CV builder and real-time financial data synchronization for global market rates.',
    link: 'https://tools.bongobiz.com',
    tags: ['React', 'API Integration', 'Automation']
  },
  {
    title: 'Aanshi Agro Fresh',
    description: 'A comprehensive agrotech solution optimizing the supply chain for fresh products. Developed as a responsive web application to streamline farm inventory management and distribution logistics.',
    link: 'https://aanshiagrofresh.netlify.app/',
    tags: ['Logistics', 'Web App', 'Responsive']
  },
];

export default function Projects() {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="py-24 bg-[var(--background)]"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center text-[var(--foreground)] tracking-tight">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -12 }}
              className="group p-8 bg-[var(--background)] rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.03)] border border-[var(--secondary)]/10 hover:border-[var(--primary)]/30 transition-all duration-500"
            >
              <div className="flex gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">{project.title}</h3>
              <p className="text-[var(--secondary)] mb-8 leading-relaxed line-clamp-3">{project.description}</p>
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 text-[var(--primary)] font-bold group/link"
              >
                Explore Project 
                <ExternalLink size={18} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
