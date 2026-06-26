import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="app-container">
      {/* Dynamic Animated Background Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Floating Header Navbar */}
      <Navbar />

      {/* Page Sections */}
      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <ContactForm />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Abhiman Singh. All rights reserved.
          </p>
          <p className="footer-subtext">
            Designed & Built with passion using the MERN Stack.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
