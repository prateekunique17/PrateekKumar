import { useMemo } from 'react';
import { portfolioData } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import MainLayout from './layouts/MainLayout';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(
    () => portfolioData.navigation.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <MainLayout
      theme={theme}
      onToggleTheme={toggleTheme}
      activeSection={activeSection}
    >
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Achievements />
      <Certificates />
      <Skills />
      <Education />
      <Contact />
    </MainLayout>
  );
}
