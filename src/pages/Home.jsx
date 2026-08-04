import React, { useEffect } from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import ProjectsSection from '../components/sections/ProjectsSection';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import Certifications from '../components/sections/Certifications';
import Contact from '../components/sections/Contact';

const Home = () => {
  // Handle scroll to hash on load or when navigating back
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="flex flex-col gap-12 lg:gap-24">
      <Hero />
      <About />
      <Experience />
      <ProjectsSection />
      <Skills />
      <Education />
      <Certifications />
      <Contact />
    </div>
  );
};

export default Home;
