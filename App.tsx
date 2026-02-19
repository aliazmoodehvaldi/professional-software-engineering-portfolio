import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import SkillsGrid from './components/SkillsGrid';
import ProjectsGrid from './components/ProjectsGrid';
import ExperienceTimeline from './components/ExperienceTimeline';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'home',
        'about',
        'skills',
        'projects',
        'experience',
        'contact',
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-primary selection:text-black">
      <Navbar activeSection={activeSection} />

      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>

        <section
          id="about"
          className="w-full py-24 bg-surface-dark/20 border-y border-slate-800/30 overflow-x-hidden">
          <AboutMe />
        </section>

        <section id="skills" className="py-24 bg-background-dark relative">
          <SkillsGrid />
        </section>

        <section id="projects" className="py-24">
          <ProjectsGrid />
        </section>

        <section
          id="experience"
          className="py-24 bg-surface-dark/30 border-t border-slate-800/50">
          <ExperienceTimeline />
        </section>

        <section id="contact" className="py-24 relative overflow-hidden">
          <ContactForm />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
