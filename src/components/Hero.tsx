import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { Scene3D } from './Scene3D';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.5,
      });

      gsap.to('.floating-card', {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.3,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-20 overflow-hidden"
    >
      <Scene3D />

      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="inline-block px-4 py-1.5 mb-8 border border-white/10 rounded-full bg-white/5 backdrop-blur-md"
          >
            <span className="text-xs font-bold tracking-widest uppercase text-accent">Award Winning Studio</span>
          </motion.div>

          <h1
            ref={titleRef}
            className="hero-stagger text-6xl md:text-[10rem] font-black leading-[0.85] tracking-tighter mb-8"
          >
            HUMAN<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/50 to-white/20">
              CENTERED
            </span><br />
            TECH
          </h1>

          <p className="hero-stagger text-lg md:text-2xl text-secondary max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            We build products people love. Combining cutting-edge technology with deep human empathy to create digital experiences that matter.
          </p>

          <div className="hero-stagger flex flex-col md:flex-row items-center justify-center gap-6">
            <button className="px-10 py-5 bg-white text-black font-black rounded-2xl hover:bg-accent hover:text-white transition-all transform hover:scale-105 active:scale-95">
              Explore Our Work
            </button>
            <button className="px-10 py-5 border border-white/20 font-bold rounded-2xl hover:bg-white/5 transition-all">
              Our Philosophy
            </button>
          </div>
        </div>
      </div>

      {/* Floating UI Elements */}
      <div className="hidden lg:block">
        <div className="floating-card absolute top-1/4 left-10 w-64 p-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl rotate-[-5deg]">
          <div className="w-12 h-12 bg-accent/20 rounded-xl mb-4 flex items-center justify-center">
            <div className="w-6 h-6 bg-accent rounded-lg" />
          </div>
          <div className="h-2 w-3/4 bg-white/20 rounded-full mb-2" />
          <div className="h-2 w-1/2 bg-white/10 rounded-full" />
        </div>

        <div className="floating-card absolute bottom-1/4 right-10 w-72 p-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl rotate-[8deg]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-white/10 rounded-full" />
            <div className="flex-1">
              <div className="h-2 w-full bg-white/20 rounded-full mb-2" />
              <div className="h-2 w-2/3 bg-white/10 rounded-full" />
            </div>
          </div>
          <div className="h-32 w-full bg-white/5 rounded-2xl" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-secondary">Scroll to discover</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: -1 }}
        >
          <ArrowDown size={16} className="text-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
};
