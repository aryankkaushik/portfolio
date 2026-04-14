'use client';

import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-[#0d0d0d] relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <SectionHeader 
          title="Get In Touch" 
          subtitle="Let's build something amazing together"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#121212] border border-white/5 rounded-3xl p-12 mt-12 shadow-2xl"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] to-[#CCFF00]">Conversation?</span>
          </h3>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            I'm currently looking for internship opportunities and would love to hear from you. Whether it's a project, a job, or just a chat about tech.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a 
              href="mailto:placeholder@email.com" 
              className="px-10 py-4 bg-[#00D2FF] hover:bg-[#00b2d9] text-[#0a0a0a] font-bold rounded-full transition-all transform hover:scale-105"
            >
              Email Me
            </a>
            <div className="flex gap-4 items-center">
              <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:text-[#00D2FF] hover:border-[#00D2FF] transition-all">
                LinkedIn
              </a>
              <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:text-[#CCFF00] hover:border-[#CCFF00] transition-all">
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Background Glows */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#00D2FF]/5 rounded-full blur-[100px] -translate-y-1/2 -ml-32" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-[#CCFF00]/5 rounded-full blur-[100px] -translate-y-1/2 -mr-32" />
      
      <footer className="mt-24 pt-12 border-t border-white/5 text-center text-gray-500 text-sm font-mono">
        <p>&copy; {new Date().getFullYear()} ARYAN | PROUDLY BUILT WITH NEXT.JS & THREE.JS</p>
      </footer>
    </section>
  );
}
