'use client';

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Timeline from "@/components/sections/Timeline";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from 'framer-motion';

const MyExpertiseMarquee = () => {
  const skills = ["Web Development", "Business Consulting", "Automation (n8n)"];
  return (
    <div className="py-10 bg-zinc-950 overflow-hidden border-y border-zinc-800">
      <motion.div 
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {[...skills, ...skills, ...skills].map((skill, i) => (
          <span key={i} className="text-xl font-medium text-zinc-400">{skill}</span>
        ))}
      </motion.div>
    </div>
  );
};

const FeaturedProjectsMarquee = () => {
  const projects = ["BongoBiz.com", "Tools.BongoBiz.com", "Aanshi Agro Fresh", "Suronno Enterprises", "Classified Marketplace", "AI Utility Services"];
  return (
    <div className="py-10 bg-zinc-950 overflow-hidden border-y border-zinc-800">
      <motion.div 
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {[...projects, ...projects, ...projects].map((project, i) => (
          <span key={i} className="text-xl font-medium text-zinc-400">{project}</span>
        ))}
      </motion.div>
    </div>
  );
};

const TechnicalProficiencyMarquee = () => {
  const techStack = ["Next.js", "React", "Node.js", "Firebase", "Supabase", "PostgreSQL", "Tailwind CSS", "n8n Automation"];
  return (
    <div className="py-10 bg-zinc-950 overflow-hidden border-y border-zinc-800">
      <motion.div 
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {[...techStack, ...techStack, ...techStack].map((tech, i) => (
          <span key={i} className="text-xl font-medium text-zinc-400">{tech}</span>
        ))}
      </motion.div>
    </div>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Hero />
      <Services />
      <MyExpertiseMarquee />
      <About />
      <Projects />
      <FeaturedProjectsMarquee />
      <Skills />
      <TechnicalProficiencyMarquee />
      <Timeline />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
