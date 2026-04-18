import './Education.css';
import { cvData } from '../../data/cvData';

const Education = () => {
  const { education } = cvData;

  return (
    <section id="education">
      <div className="container">
        <h2>Academic Background</h2>
        <div className="education-grid">
          {education.map((edu, index) => (
            <div key={index} className="edu-card glass-card">
              <div className="edu-header">
                <div className="edu-title-group">
                  <div className="edu-info">
                    <h3>{edu.school}</h3>
                    <span className="edu-duration">{edu.duration}</span>
                  </div>
                </div>
              </div>
              <h4 className="degree">{edu.degree}</h4>
              <p className="cgpa">CGPA: <span className="cgpa-value">{edu.cgpa}</span></p>
              <ul className="achievements">
                {edu.achievements.map((ach, i) => (
                  <li key={i}>{ach}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
