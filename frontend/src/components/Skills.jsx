import React from 'react';
import { Code, Server, Wrench, Brain } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <Code size={24} className="cat-icon" />,
      items: [
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 85 },
      ],
    },
    {
      title: 'Web Technologies',
      icon: <Server size={24} className="cat-icon" />,
      items: [
        { name: 'React.js', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'Express.js', level: 80 },
        { name: 'MongoDB', level: 75 },
        { name: 'HTML & CSS', level: 90 },
      ],
    },
    {
      title: 'Tools & Utilities',
      icon: <Wrench size={24} className="cat-icon" />,
      items: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'Postman', level: 80 },
        { name: 'REST APIs', level: 85 },
        { name: 'VS Code', level: 95 },
      ],
    },
    {
      title: 'Core Computer Science',
      icon: <Brain size={24} className="cat-icon" />,
      items: [
        { name: 'Data Structures & Algorithms', level: 85 },
        { name: 'Object-Oriented Programming (OOPs)', level: 90 },
        { name: 'Problem Solving & Logic', level: 90 },
        { name: 'API Design', level: 80 },
        { name: 'Database Management', level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Expertise</h2>
      
      <div className="grid-2">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="skill-category-card glass-card">
            <div className="category-header">
              {category.icon}
              <h3>{category.title}</h3>
            </div>
            
            <div className="skills-grid">
              {category.items.map((skill, sIdx) => (
                <div key={sIdx} className="skill-item-progress">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="progress-bar-track">
                    <div 
                      className="progress-bar-fill" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
