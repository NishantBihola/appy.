import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'CEO at Lumina',
    content: "Appy didn't just build us an app; they built us a business. Their understanding of our users was profound, and the final product exceeded all our expectations.",
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    name: 'Michael Chen',
    role: 'Product Lead at Vortex',
    content: 'The attention to detail and the smooth animations they implemented have made our platform a joy to use. Our conversion rates have increased by 40% since launch.',
    avatar: 'https://i.pravatar.cc/150?u=michael',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Founder of Aura',
    content: 'Working with Appy was a seamless experience. They are true partners who care as much about the success of the product as we do.',
    avatar: 'https://i.pravatar.cc/150?u=elena',
  },
];

export const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 px-6 bg-black overflow-hidden">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto relative">
          <Quote className="absolute -top-10 -left-10 w-20 h-20 text-white/5" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-12"
            >
              <p className="text-3xl md:text-5xl font-medium leading-tight tracking-tight">
                "{testimonials[current].content}"
              </p>
              
              <div className="flex flex-col items-center gap-4">
                <img
                  src={testimonials[current].avatar}
                  alt={testimonials[current].name}
                  className="w-20 h-20 rounded-full border-2 border-accent p-1"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-xl font-bold">{testimonials[current].name}</div>
                  <div className="text-secondary text-sm uppercase tracking-widest">
                    {testimonials[current].role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-6 mt-16">
            <button
              onClick={prev}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={next}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
