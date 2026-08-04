import React from 'react';
import { portfolioData } from '../../portfolioData';

const Footer = () => {
  return (
    <footer className="w-full py-8 mt-20 border-t border-white/10 glass">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm text-gray-400">
          &copy; 2026 {portfolioData.personal.name}. All rights reserved.
        </p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            GitHub
          </a>
          <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
