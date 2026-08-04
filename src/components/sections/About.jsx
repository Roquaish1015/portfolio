import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { portfolioData } from '../../portfolioData';

const About = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading subtitle="About Me">Who I Am</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
              {portfolioData.personal.professionalSummary}
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-16 h-[1px] bg-primary"></div>
              <span className="text-accent uppercase tracking-widest text-sm font-semibold">Driven to Build</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-grotesk font-bold text-white mb-6">A Quick Journey</h3>
            <div className="space-y-6 relative border-l border-white/20 ml-3">
              {[
                { year: "2023", event: "Started B.Tech at IILM University" },
                { year: "Present", event: "Exploring AI, ML & Full Stack Development" },
                { year: "Future", event: "Building scalable real-world solutions" }
              ].map((item, idx) => (
                <div key={idx} className="relative pl-6">
                  <span className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-accent"></span>
                  <p className="text-sm text-primary font-bold mb-1">{item.year}</p>
                  <p className="text-gray-300">{item.event}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
