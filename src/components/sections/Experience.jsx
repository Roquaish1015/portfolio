import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { portfolioData } from '../../portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading subtitle="Professional">Work Experience</SectionHeading>
        
        <div className="mt-12 max-w-4xl mx-auto">
          {portfolioData.experience.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass p-8 md:p-10 rounded-3xl mb-8 group hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <h3 className="text-2xl font-grotesk font-bold text-white group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-lg text-accent mt-1">{exp.company}</p>
                </div>
                <div className="mt-4 md:mt-0 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300">
                  {exp.period}
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
