'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import RotatingObject from '../three/RotatingObject';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* 3D Background / Object */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} color="#00D2FF" intensity={2} />
          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <RotatingObject />
          </Float>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-[#00D2FF] font-mono mb-4 tracking-widest uppercase text-sm md:text-base">
            &lt; Aspiring Software Developer /&gt;
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] to-[#CCFF00]">Aryan</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            I'm a 1st-year CSE student at Manav Rachna University, passionate about solving logic-based problems and building futuristic tech.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <button className="px-8 py-3 bg-[#00D2FF] hover:bg-[#00b2d9] text-[#0a0a0a] font-bold rounded-full transition-all transform hover:scale-105">
            View My Projects
          </button>
          <button className="px-8 py-3 border border-[#00D2FF] text-[#00D2FF] hover:bg-[#00D2FF]/10 font-bold rounded-full transition-all transform hover:scale-105">
            Contact Me
          </button>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-3 bg-[#00D2FF] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
