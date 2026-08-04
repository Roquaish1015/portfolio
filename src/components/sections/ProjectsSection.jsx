import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiExternalLink, FiGithub, FiClipboard, FiShield } from 'react-icons/fi';
import { portfolioData } from '../../portfolioData';

const ProjectsSection = () => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'BugTracker': return <FiClipboard size={32} className="text-primary" />;
      case 'Shield': return <FiShield size={32} className="text-success" />;
      default: return <FiExternalLink size={32} />;
    }
  };

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Premium Section Heading */}
        <div className="mb-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-accent text-sm font-medium tracking-widest uppercase mb-3"
          >
            Featured Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-grotesk font-bold text-white leading-tight"
          >
            What I've Built
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-primary mt-6 rounded-full"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl text-gray-400 max-w-2xl mb-16"
        >
          From zero-downtime deployments to social impact apps — I build things that matter.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {portfolioData.projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.2 }}
              className="glass rounded-3xl overflow-hidden group flex flex-col border border-white/5 hover:border-primary/30 transition-colors duration-300"
            >
              <div className="h-48 md:h-64 bg-gradient-to-br from-white/5 to-white/10 p-8 flex items-center justify-center border-b border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/20 transition-colors duration-500"></div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="z-10 bg-card p-6 rounded-2xl shadow-premium border border-white/10"
                >
                  {getIcon(project.icon)}
                </motion.div>
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-2xl font-grotesk font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 flex-grow">
                  {project.solution}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-accent">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400">
                      +{project.techStack.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <Link
                    to={`/project/${project.id}`}
                    className="flex-1 py-3 text-center bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-glow"
                  >
                    View Details
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                  >
                    <FiGithub size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
