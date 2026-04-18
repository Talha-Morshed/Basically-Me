import { useState } from 'react';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Education from './components/Education/Education';
import Projects from './components/Projects/Projects';
import Achievements from './components/Achievements/Achievements';
import { cvData } from './data/cvData';
import './styles/global.css';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  const renderSection = () => {
    switch (activeSection) {
      case 'hero':
        return <Hero />;
      case 'about':
        return <About />;
      case 'skills':
        return <Skills />;
      case 'experience':
        return <Experience />;
      case 'education':
        return <Education />;
      case 'projects':
        return <Projects />;
      case 'achievements':
        return <Achievements />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="app">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <div className="view-enter">
          {renderSection()}
        </div>
      </main>
      <footer style={{
        textAlign: 'center', 
        padding: '20px', 
        background: 'transparent', 
        borderTop: '1px solid var(--glass-border)'
      }}>
        <p style={{
          color: 'var(--text-secondary)', 
          fontSize: '0.65rem', 
          textTransform: 'uppercase', 
          letterSpacing: '2px'
        }}>
          © 2026 {cvData.personal.name}
        </p>
      </footer>
    </div>
  );
}

export default App;
App;
