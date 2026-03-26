import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Lumina',
    category: 'Fintech App',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000',
    size: 'large',
  },
  {
    title: 'Vortex',
    category: 'E-commerce Platform',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1000',
    size: 'small',
  },
  {
    title: 'Aura',
    category: 'Wellness Wearable',
    image: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&q=80&w=1000',
    size: 'small',
  },
  {
    title: 'Nexus',
    category: 'Social Network',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
    size: 'large',
  },
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 px-6 bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-accent font-bold tracking-widest uppercase text-xs">Selected Work</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mt-4">
              FEATURED <br />
              <span className="text-secondary">PROJECTS.</span>
            </h2>
          </div>
          <button className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white text-black transition-all">
            View All Work
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-[2.5rem] cursor-pointer ${
                project.size === 'large' ? 'md:col-span-1' : 'md:col-span-1'
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-accent font-bold text-xs uppercase tracking-widest mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-4xl font-bold">{project.title}</h3>
                  </div>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <ArrowUpRight size={32} />
                  </div>
                </div>
              </div>

              {/* Mobile Info */}
              <div className="md:hidden mt-6 px-4">
                <span className="text-accent font-bold text-xs uppercase tracking-widest">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
