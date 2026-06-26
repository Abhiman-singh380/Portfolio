import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: null,
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: null, message: '' });

    // Validate email
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({
        submitting: false,
        success: false,
        message: 'Please enter a valid email address.',
      });
      return;
    }

    try {
      const backendUrl = import.meta.env.VITE_API_URL || 'https://portfolio-hh7j.onrender.com/api/contact';
      
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          submitting: false,
          success: true,
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          submitting: false,
          success: false,
          message: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setStatus({
        submitting: false,
        success: false,
        message: 'Unable to reach the server. Please ensure the backend is running.',
      });
    }
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="contact-layout">
        <div className="contact-info glass-card">
          <h3 className="card-title">Contact Information</h3>
          <p className="contact-subtitle">
            Feel free to reach out to me for project collaborations, job opportunities, or just to say hello!
          </p>
          
          <div className="info-list">
            <div className="info-item">
              <div className="info-icon-box">
                <Mail size={20} />
              </div>
              <div className="info-text">
                <span>Email</span>
                <a href="mailto:officialabhiman63@gmail.com">officialabhiman63@gmail.com</a>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon-box">
                <Phone size={20} />
              </div>
              <div className="info-text">
                <span>Phone</span>
                <a href="tel:+916391027380">+91-6391027380</a>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon-box">
                <MapPin size={20} />
              </div>
              <div className="info-text">
                <span>Location</span>
                <span>Greater Noida / Prayagraj, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container glass-card">
          <h3 className="card-title">Send a Message</h3>
          
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Job Inquiry / Project Discussion"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="5"
                required
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary submit-btn" 
              disabled={status.submitting}
            >
              {status.submitting ? (
                <>
                  <Loader size={18} className="spin-icon" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>

            {status.message && (
              <div className={`status-feedback ${status.success ? 'success' : 'error'}`}>
                {status.success ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                <span>{status.message}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
