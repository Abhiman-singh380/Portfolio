import React, { useState } from 'react';
import { BookOpen, Award, CheckCircle, GraduationCap } from 'lucide-react';

const About = () => {
  const [activeTab, setActiveTab] = useState('education');

  const education = [
    {
      degree: 'B.Tech (Computer Science Engineering)',
      school: 'United College of Engineering and Research, Greater Noida',
      duration: '2022 – 2026',
      detail: 'SGPA: 7.2/10. Core focus on Data Structures & Algorithms, OOPs, DBMS, and Web Application Development.',
    },
    {
      degree: 'Class XII (Senior Secondary)',
      school: 'Saraswati Bal Mandir Inter College, Prayagraj',
      duration: '2021',
      detail: 'Percentage: 82%. Focus on Science and Mathematics streams.',
    },
    {
      degree: 'Class X (Secondary)',
      school: 'Suman Vidya Niketan Inter College, Prayagraj',
      duration: '2019',
      detail: 'Percentage: 76%. Core subject foundation.',
    },
  ];

  const certifications = [
    'Introduction to Cybersecurity',
    'Cybersecurity Essentials',
    'Microsoft Learn Student Ambassador',
    'Data Structures and Algorithms with Java – Apna College',
    '1st Rank in Mini Innovation Project at Bangkok',
    'AIR 1514 in iCAT Examination',
  ];

  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-layout">
        <div className="about-bio glass-card">
          <h3 className="card-title">My Journey</h3>
          <p>
            I am a Computer Science undergraduate (graduation year 2026) who loves code and solving structural problems. Over the past few years, I have built solid foundations in <strong>Java</strong>, <strong>Data Structures & Algorithms (DSA)</strong>, and the <strong>MERN Stack (MongoDB, Express, React, Node)</strong>.
          </p>
          <p>
            My approach is centered around building responsive user experiences backed by robust, secure, and clean APIs. I'm always eager to learn, adapt, and build tools that bring tangible value.
          </p>
          
          <div className="about-stats">
            <div className="stat-box">
              <span className="stat-number">3+</span>
              <span className="stat-label">Full Projects</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">1st</span>
              <span className="stat-label">Rank in Bangkok Project</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">1.5k+</span>
              <span className="stat-label">iCAT Rank</span>
            </div>
          </div>
        </div>

        <div className="about-details glass-card">
          <div className="tabs-header">
            <button 
              className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              <GraduationCap size={18} />
              Education
            </button>
            <button 
              className={`tab-btn ${activeTab === 'certs' ? 'active' : ''}`}
              onClick={() => setActiveTab('certs')}
            >
              <Award size={18} />
              Certifications & Achievements
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'education' && (
              <div className="timeline">
                {education.map((item, index) => (
                  <div className="timeline-item" key={index}>
                    <div className="timeline-dot"></div>
                    <div className="timeline-header">
                      <span className="timeline-duration">{item.duration}</span>
                      <h4 className="timeline-degree">{item.degree}</h4>
                    </div>
                    <h5 className="timeline-school">{item.school}</h5>
                    <p className="timeline-detail">{item.detail}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'certs' && (
              <ul className="certs-list">
                {certifications.map((item, index) => (
                  <li key={index} className="cert-item">
                    <CheckCircle size={18} className="cert-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
