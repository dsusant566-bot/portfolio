
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center flex flex-col items-center"
      >
        <h1 className="text-6xl md:text-8xl font-bold text-[var(--foreground)] mb-4 tracking-tight">
          Susanta Daw
        </h1>
        <p className="text-xl md:text-2xl text-[var(--secondary)] mb-8 font-medium">
          Tech Entrepreneur & Full-stack Developer
        </p>
        <div className="mb-12">
          {/* Profile Picture Container */}
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gold-400 relative">
            <Image 
              src="/profile.jpg" // assuming you saved my picture as 'profile.jpg' in the /public folder
              alt="Susanta Daw"
              fill
              style={{ objectFit: "cover" }}

              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
