'use client';

import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

const journey = [
  {
    title: 'C & Logic Building',
    description: 'Mastered the fundamentals of memory management and logical problem solving.',
    status: 'Completed',
    date: 'Early 2025'
  },
  {
    title: 'Python Mastery',
    description: 'Exploring Python for automation and data manipulation.',
    status: 'In Progress',
    date: 'Current'
  },
  {
    title: 'Artificial Intelligence',
    description: 'Diving into the world of Machine Learning and AI agents.',
    status: 'Upcoming',
    date: 'Next Goal'
  }
];

export default function LearningJourney() {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        <SectionHeader 
          title="Learning Journey" 
          subtitle="A roadmap of my technical evolution"
        />
        
        <div className="relative border-l-2 border-[#00D2FF]/20 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2">
          {journey.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}
            >
              {/* Dot */}
              <div className="absolute top-0 -left-[1.65rem] md:left-auto md:right-[-2.65rem] w-5 h-5 bg-[#00D2FF] rounded-full border-4 border-[#0a0a0a] shadow-[0_0_15px_rgba(0,210,255,0.5)]" 
                style={index % 2 !== 0 ? { left: '-2.65rem', right: 'auto' } : {}}
              />
              
              <div className="bg-[#121212] p-6 rounded-2xl border border-white/5 hover:border-[#00D2FF]/20 transition-all">
                <span className="text-[10px] font-mono text-[#00D2FF] bg-[#00D2FF]/10 px-2 py-1 rounded uppercase mb-2 inline-block">
                  {item.status}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.description}</p>
                <span className="text-xs text-gray-600 font-mono">{item.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
