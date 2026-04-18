import './Skills.css';
import { cvData } from '../../data/cvData';

const Skills = () => {
  const { skills } = cvData;

  return (
    <section id="skills">
      <div className="container">
        <h2>Technical Expertise</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="skill-category glass-card">
              <h3 className="category-title">{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
              <div className="skill-list">
                {items.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
