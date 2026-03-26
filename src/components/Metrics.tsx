import React from 'react';
import { motion } from 'motion/react';

const stats = [
  { label: 'Years Experience', value: '12+' },
  { label: 'Happy Clients', value: '85+' },
  { label: 'Lines of Code', value: '2.4M' },
  { label: 'Cups of Coffee', value: '∞' },
];

export const Metrics: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-[#050505] border-y border-white/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center lg:text-left"
            >
              <div className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm uppercase tracking-[0.3em] text-secondary font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
