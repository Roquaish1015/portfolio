import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiGithub, FiExternalLink } from 'react-icons/fi';
import { portfolioData } from '../portfolioData';
import MagneticButton from '../components/ui/MagneticButton';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const project = portfolioData.projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24">
        <h1 className="text-4xl font-grotesk font-bold text-white mb-4">Project Not Found</h1>
        <button onClick={() => navigate('/')} className="text-primary hover:text-accent transition-colors">
          Return Home
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-24 relative z-10"
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-12">
          <FiArrowLeft /> Back to Portfolio
        </Link>
        
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
            <h1 className="text-5xl md:text-6xl font-grotesk font-bold text-white leading-tight">
              {project.title}
            </h1>
            <div className="flex gap-4">
              {project.liveDemo && (
                <MagneticButton href={project.liveDemo}>
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors shadow-glow">
                    <FiExternalLink size={20} />
                  </div>
                </MagneticButton>
              )}
              {project.github && (
                <MagneticButton href={project.github}>
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                    <FiGithub size={20} />
                  </div>
                </MagneticButton>
              )}
            </div>
          </div>
          
          <div className="w-full h-[300px] md:h-[500px] rounded-3xl overflow-hidden relative mb-16 border border-white/10 shadow-premium">
            <div className="absolute inset-0 bg-gradient-to-br from-card to-background flex items-center justify-center text-6xl opacity-50">
              {project.thumbnail}
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <section>
                <h3 className="text-2xl font-grotesk font-bold text-white mb-4">The Problem</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{project.problem}</p>
              </section>
              
              <section>
                <h3 className="text-2xl font-grotesk font-bold text-white mb-4">The Solution</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{project.solution}</p>
              </section>

              <section>
                <h3 className="text-2xl font-grotesk font-bold text-white mb-4">Challenges & Approach</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{project.challenges}</p>
              </section>

              <section>
                <h3 className="text-2xl font-grotesk font-bold text-white mb-4">Results</h3>
                <div className="p-6 rounded-2xl bg-success/10 border border-success/20">
                  <p className="text-success font-medium text-lg">{project.results}</p>
                </div>
              </section>
            </div>
            
            <div className="space-y-8">
              <div className="glass p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-white mb-6">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="glass p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-white mb-6">Key Features</h3>
                <ul className="space-y-4">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
