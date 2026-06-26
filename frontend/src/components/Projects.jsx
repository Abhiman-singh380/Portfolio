import React from 'react';
import { ExternalLink, Layers, Globe, Cpu } from 'lucide-react';

const GithubIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Projects = () => {
  const projects = [
    {
      title: 'Cara Fashion E-Commerce Website',
      duration: 'May 2026 – Jun 2026',
      tech: ['HTML', 'CSS', 'JavaScript', 'Google Maps API'],
      description: 'A fully responsive and user-friendly fashion e-commerce storefront. Designed a sleek product catalog, active cart, and interactive image slider.',
      highlights: [
        'Developed modular product listing, product details, cart, blog, and contact forms.',
        'Implemented interactive image gallery and fluid sidebar/mobile navigation using native JS.',
        'Integrated responsive design principles and embedded Google Maps for store location.'
      ],
      github: 'https://github.com/singhabhimangithub',
      live: '#',
      category: 'Frontend'
    },
    {
      title: 'Leave Management System (Role-Based Portal)',
      duration: 'Jan 2025',
      tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
      description: 'An automated, secure role-based portal for requesting and approving leave applications.',
      highlights: [
        'Designed system roles for Students, Faculty, and Admin with distinct permissions.',
        'Built secure REST APIs using Node.js, Express, and Mongoose ODM.',
        'Integrated session authorization and automated processing to improve workflow efficiency.'
      ],
      github: 'https://github.com/singhabhimangithub',
      live: '#',
      category: 'Backend'
    },
    {
      title: 'Real-Time Currency Converter',
      duration: 'Jan 2026',
      tech: ['React.js', 'Tailwind CSS', 'Exchange Rate API', 'Debouncing'],
      description: 'A responsive frontend tool providing real-time exchange rates with optimized rendering.',
      highlights: [
        'Built a clean dashboard interface using React hook states and Tailwind grid styling.',
        'Linked exchange rate API endpoint for immediate live currency updates.',
        'Optimized input requests using JS debouncing and built-in error handling fallback.'
      ],
      github: 'https://github.com/singhabhimangithub',
      live: '#',
      category: 'React'
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Featured Projects</h2>
      
      <div className="grid-3">
        {projects.map((project, idx) => (
          <div key={idx} className="project-card glass-card">
            <div className="project-badge">{project.category}</div>
            
            <div className="project-header">
              <span className="project-date">{project.duration}</span>
              <h3>{project.title}</h3>
            </div>
            
            <p className="project-desc">{project.description}</p>
            
            <div className="project-highlights">
              <h4>Key Accomplishments:</h4>
              <ul>
                {project.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            </div>
            
            <div className="project-tech-stack">
              {project.tech.map((t, tIdx) => (
                <span key={tIdx} className="tech-tag">{t}</span>
              ))}
            </div>
            
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="proj-link-btn">
                <GithubIcon size={18} />
                <span>Source</span>
              </a>
              <a href={project.live} className="proj-link-btn primary-link">
                <ExternalLink size={18} />
                <span>Live Demo</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
