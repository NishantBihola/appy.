import React from 'react';
import { motion } from 'motion/react';
import { Send, Mail, Phone, MapPin, Instagram, Twitter, Linkedin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-[#050505]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-accent font-bold tracking-widest uppercase text-xs">Get in Touch</span>
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter">
                LET'S BUILD <br />
                <span className="text-secondary">SOMETHING</span> <br />
                GREAT.
              </h2>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-secondary mb-1">Email Us</div>
                  <div className="text-xl font-bold">hello@appy.studio</div>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-secondary mb-1">Call Us</div>
                  <div className="text-xl font-bold">+1 (555) 123-4567</div>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-secondary mb-1">Visit Us</div>
                  <div className="text-xl font-bold">San Francisco, CA</div>
                </div>
              </div>
            </div>

            <div className="flex gap-6 pt-8">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5 }}
                  className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 md:p-16 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-xl"
          >
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-secondary font-bold">Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-secondary font-bold">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-secondary font-bold">Subject</label>
                <select className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent outline-none transition-colors appearance-none">
                  <option className="bg-black">New Project</option>
                  <option className="bg-black">Partnership</option>
                  <option className="bg-black">General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-secondary font-bold">Message</label>
                <textarea
                  placeholder="Tell us about your project..."
                  rows={4}
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent outline-none transition-colors resize-none"
                />
              </div>

              <button className="w-full py-6 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-accent hover:text-white transition-all group">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>

        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-secondary text-sm">
          <div>© 2026 APPY STUDIO. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </footer>
      </div>
    </section>
  );
};
