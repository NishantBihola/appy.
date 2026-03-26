import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-text p', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power3.out',
      });

      gsap.from('.about-image', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 bg-black relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="about-text space-y-12">
            <div className="space-y-4">
              <span className="text-accent font-bold tracking-widest uppercase text-xs">Our Philosophy</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
                WE BELIEVE IN <br />
                <span className="italic text-secondary">HUMAN-FIRST</span> <br />
                INNOVATION.
              </h2>
            </div>

            <div className="space-y-6 text-xl text-secondary leading-relaxed max-w-xl">
              <p>
                Technology should never be the goal. It's the tool we use to solve real problems for real people. We don't just build apps; we craft experiences that resonate on an emotional level.
              </p>
              <p>
                Our approach combines rigorous data analysis with intuitive design. We listen, we observe, and then we build. This is how we create products that don't just work—they inspire.
              </p>
            </div>

            <div className="flex gap-12 pt-6">
              <div>
                <div className="text-4xl font-bold mb-2">120+</div>
                <div className="text-xs uppercase tracking-widest text-secondary">Projects Delivered</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-xs uppercase tracking-widest text-secondary">Design Awards</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="about-image aspect-[4/5] rounded-[2rem] overflow-hidden relative z-10">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                alt="Team working"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 blur-3xl rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-500/10 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};
