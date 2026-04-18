import './Hero.css';
import { cvData } from '../../data/cvData';

const Hero = () => {
  const { personal } = cvData;

  return (
    <section className="hero-section">
      <div className="container hero-container">
        <span className="welcome-badge">Currently Available</span>
        <h1>{personal.name.split(' ')[0]} <span className="highlight">{personal.name.split(' ')[1]}</span></h1>
        <p className="tagline">{personal.tagline}</p>
      </div>
    </section>
  );
};

export default Hero;
