import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../portfolioData';
import { FiExternalLink } from 'react-icons/fi';

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="container mx-auto px-6 lg:px-12">

        {/* Section Heading */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-accent text-sm font-medium tracking-widest uppercase mb-3"
          >
            Achievements
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-grotesk font-bold text-white"
          >
            Certifications
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-primary mt-6 rounded-full"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-xl text-white mb-2">
                  {cert.title}
                </h3>

                <p className="text-gray-400 text-sm">
                  {cert.issuer}
                </p>

                <span className="inline-block mt-3 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs">
                  {cert.date}
                </span>
              </div>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition duration-300"
              >
                View Certificate
                <FiExternalLink size={16} />
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;