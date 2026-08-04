import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { portfolioData } from '../../portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-24 relative z-10">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading subtitle="Academic">Education</SectionHeading>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioData.education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-accent/30 transition-all duration-300 relative overflow-hidden flex flex-col gap-4"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl"></div>
              <div className="text-4xl">{edu.icon}</div>
              <div>
                <h3 className="text-lg font-grotesk font-bold text-white mb-1 relative z-10">
                  {edu.degree}
                </h3>
                <p className="text-gray-300 relative z-10">{edu.institution}</p>
                <p className="text-accent font-medium mt-3 inline-block px-3 py-1 bg-white/5 rounded-full text-sm relative z-10">
                  {edu.period}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
