import React from 'react';
import { Briefcase, Calendar, MapPin, Compass } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'RPA Developer Intern',
      company: 'Asian Institute of Technology',
      location: 'Bangkok, Thailand',
      period: 'September 2024',
      details: [
        'Designed, tested, and optimized automated workflows using Samsung Brity RPA Designer & Orchestrator.',
        'Successfully automated high-frequency, repetitive business processes, resulting in a substantial reduction of human error rates.',
        'Configured RPA bots to interact across internal web portals and legacy desktop structures.',
        'Collaborated in a cross-cultural technical team to align automation targets with operational needs.'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <h2 className="section-title">Work Experience</h2>
      
      <div className="experience-timeline">
        {experiences.map((exp, idx) => (
          <div key={idx} className="exp-card glass-card">
            <div className="exp-glow-line"></div>
            <div className="exp-icon-container">
              <Briefcase size={22} className="exp-icon" />
            </div>
            
            <div className="exp-header">
              <div className="exp-title-meta">
                <span className="exp-tag">Internship</span>
                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
              </div>
              
              <div className="exp-details-meta">
                <div className="meta-item">
                  <Calendar size={16} />
                  <span>{exp.period}</span>
                </div>
                <div className="meta-item">
                  <MapPin size={16} />
                  <span>{exp.location}</span>
                </div>
              </div>
            </div>
            
            <div className="exp-body">
              <ul>
                {exp.details.map((detail, dIdx) => (
                  <li key={dIdx}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
