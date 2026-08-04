import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiFileText } from 'react-icons/fi';
import MagneticButton from '../ui/MagneticButton';
import { portfolioData } from '../../portfolioData';
import heroPhoto from '../../assets/hero_photo.jpg';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            className="w-full lg:w-3/5 z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h2 variants={itemVariants} className="text-xl md:text-2xl text-accent font-medium mb-4">
              Hello, I'm
            </motion.h2>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-grotesk font-bold text-white mb-6 tracking-tighter">
              {portfolioData.personal.name}
            </motion.h1>
            <motion.div variants={itemVariants} className="flex flex-col gap-2 mb-8">
              {portfolioData.personal.title.map((t, i) => (
                <h3 key={i} className="text-2xl md:text-4xl text-gray-300 font-light">
                  {t}
                </h3>
              ))}
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
              <MagneticButton href="#projects" className="bg-white text-background px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform">
                View Work
              </MagneticButton>
              <MagneticButton href={portfolioData.personal.github} className="glass text-white px-6 py-4 rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors">
                <FiGithub size={20} /> <span className="hidden sm:inline">GitHub</span>
              </MagneticButton>
              <MagneticButton href={portfolioData.personal.linkedin} className="glass text-white px-6 py-4 rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors">
                <FiLinkedin size={20} /> <span className="hidden sm:inline">LinkedIn</span>
              </MagneticButton>
              <MagneticButton href={`mailto:${portfolioData.personal.email}`} className="glass text-white px-6 py-4 rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors">
                <FiMail size={20} /> <span className="hidden sm:inline">Contact</span>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-2/5 flex justify-center lg:justify-end z-10"
          >
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-72 h-72 md:w-96 md:h-96"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-accent blur-2xl opacity-40"></div>
              <img 
                src={heroPhoto} 
                alt={portfolioData.personal.name} 
                className="w-full h-full object-cover rounded-full border-4 border-white/10 shadow-premium relative z-10"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
