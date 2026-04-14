'use client';

import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionHeader 
            title="About Me" 
            subtitle="Bridging Logic and Creativity"
          />
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I am a first-year Computer Science Engineering student at <span className="text-[#00D2FF]">Manav Rachna University</span> with a deep fascination for how things work under the hood. 
            </p>
            <p>
              My journey into programming started with C, where I discovered the joy of building logic from scratch. Whether it's complex matrix operations or simple algorithms, I love the process of breaking down problems into smaller, solvable pieces.
            </p>
            <p>
              Currently, I'm expanding my horizons by learning <span className="text-[#CCFF00]">Python</span> and exploring the world of <span className="text-[#00D2FF]">Artificial Intelligence</span>. I believe that the future is built on clean code and innovative thinking.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#00D2FF] to-[#CCFF00] rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 aspect-square flex flex-col justify-center items-center text-center overflow-hidden">
            <div className="text-6xl mb-6">🚀</div>
            <h3 className="text-2xl font-bold text-white mb-2">The Mission</h3>
            <p className="text-gray-400">
              To build software that doesn't just solve problems, but creates meaningful impact and pushes the boundaries of what's possible.
            </p>
            
            {/* Abstract Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D2FF]/10 rounded-full blur-3xl -mr-16 -mt-16 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#CCFF00]/10 rounded-full blur-3xl -ml-16 -mb-16 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
