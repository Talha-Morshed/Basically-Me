import './Experience.css';
import { cvData } from '../../data/cvData';

const Experience = () => {
  const { experience } = cvData;

  return (
    <section id="experience">
      <div className="container">
        <h2>Professional Journey</h2>
        <div className="experience-grid">
          {experience.map((exp, index) => (
            <div key={index} className="exp-card glass-card">
              <div className="exp-header">
                <div className="exp-info">
                  <h3>{exp.role}</h3>
                  <span className="exp-company">{exp.company}</span>
                </div>
                <span className="exp-duration">{exp.duration}</span>
              </div>
              <p className="exp-description">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
