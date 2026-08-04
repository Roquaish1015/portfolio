import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { portfolioData } from '../../portfolioData';

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading subtitle="Expertise">Skills & Technologies</SectionHeading>

        <div className="flex flex-wrap gap-4 mt-12 justify-center max-w-4xl mx-auto">
          {portfolioData.skills.map((skill, idx) => (
            <SkillTag key={idx} skill={skill} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillTag = ({ skill, index }) => {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = React.useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative overflow-hidden px-5 py-3 rounded-full border border-white/10 glass cursor-pointer group flex items-center gap-2"
    >
      <span className="text-xl">{skill.icon}</span>
      <span className="relative z-10 font-medium text-gray-300 group-hover:text-white transition-colors">
        {skill.name}
      </span>
      {isHovering && (
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: `radial-gradient(circle 50px at ${position.x}px ${position.y}px, rgba(139, 92, 246, 0.3), transparent 100%)`,
          }}
        />
      )}
    </motion.div>
  );
};

export default Skills;
