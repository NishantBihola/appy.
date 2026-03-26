import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Globe, Cpu, Zap, Layers, Shield } from 'lucide-react';

const services = [
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: 'Mobile First',
    description: 'Native and cross-platform mobile applications built for performance and scale.',
    color: 'bg-blue-500',
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Web Ecosystems',
    description: 'Complex web platforms and progressive web apps with seamless user journeys.',
    color: 'bg-purple-500',
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: 'AI Integration',
    description: 'Leveraging machine learning to create smarter, more personalized user experiences.',
    color: 'bg-emerald-500',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Performance',
    description: 'Ultra-fast loading times and optimized codebases for the best possible UX.',
    color: 'bg-orange-500',
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: 'UI/UX Design',
    description: 'Award-winning interface design rooted in human psychology and accessibility.',
    color: 'bg-pink-500',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Product Strategy',
    description: 'End-to-end product roadmap planning and market fit analysis.',
    color: 'bg-cyan-500',
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 px-6 bg-[#0a0a0a]">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-20">
          <span className="text-accent font-bold tracking-widest uppercase text-xs">Our Expertise</span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mt-4 mb-8">
            FULL-STACK <br />
            <span className="text-secondary">CAPABILITIES.</span>
          </h2>
          <p className="text-xl text-secondary leading-relaxed">
            We provide comprehensive digital solutions, from initial concept and strategy to design, development, and post-launch optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group p-10 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500"
            >
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-secondary leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
