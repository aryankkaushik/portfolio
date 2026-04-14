'use client';

import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

const skills = [
  { name: 'C Programming', level: 90, icon: '⚡', category: 'Language' },
  { name: 'C++', level: 75, icon: '🔥', category: 'Language' },
  { name: 'Python', level: 40, icon: '🐍', category: 'Learning' },
  { name: 'HTML5 / CSS3', level: 85, icon: '🌐', category: 'Web' },
  { name: 'Algorithm Logic', level: 80, icon: '🧩', category: 'Logic' },
  { name: 'Arduino', level: 60, icon: '🤖', category: 'Hardware' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader 
          title="Technical Skills" 
          subtitle="Tools and technologies I'm mastering"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#121212] border border-white/5 p-6 rounded-xl hover:border-[#00D2FF]/30 transition-all group"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-3xl">{skill.icon}</span>
                <span className="text-xs font-mono text-[#00D2FF] uppercase tracking-wider bg-[#00D2FF]/10 px-2 py-1 rounded">
                  {skill.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#00D2FF] transition-colors">
                {skill.name}
              </h3>
              
              <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.2 + index * 0.1 }}
                  className="absolute h-full bg-gradient-to-r from-[#00D2FF] to-[#CCFF00]"
                />
              </div>
              <div className="mt-2 text-right text-sm font-mono text-gray-500">
                {skill.level}%
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
