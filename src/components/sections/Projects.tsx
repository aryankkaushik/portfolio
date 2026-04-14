'use client';

import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

const projects = [
  {
    title: 'Scientific Calculator',
    description: 'A comprehensive C-based calculator with trigonometric, logarithmic, and base conversion functions.',
    tech: ['C', 'Logic Building'],
    icon: '🧮'
  },
  {
    title: 'Matrix Operations Lab',
    description: 'An advanced tool for matrix arithmetic, including multiplication, transpose, and determinant calculation.',
    tech: ['C', 'Mathematics'],
    icon: '📊'
  },
  {
    title: 'Basic Algorithm Suite',
    description: 'Implementation of sorting and searching algorithms, focusing on time complexity and logic optimization.',
    tech: ['C', 'Data Structures'],
    icon: '🔗'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader 
          title="Featured Projects" 
          subtitle="Showcasing logical problem-solving through code"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:border-[#CCFF00]/30 transition-all overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 text-4xl opacity-10 group-hover:opacity-100 transition-opacity duration-500">
                {project.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#CCFF00] transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] font-mono border border-white/20 text-white/50 px-2 py-1 rounded-full group-hover:border-[#CCFF00]/50 group-hover:text-[#CCFF00] transition-all">
                    {t}
                  </span>
                ))}
              </div>
              
              {/* Glow effect on hover */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#CCFF00]/5 rounded-full blur-3xl group-hover:bg-[#CCFF00]/10 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
