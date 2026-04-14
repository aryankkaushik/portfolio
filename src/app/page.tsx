import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import LearningJourney from '@/components/sections/LearningJourney';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <LearningJourney />
      <Contact />
    </main>
  );
}
