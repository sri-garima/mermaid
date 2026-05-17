import React from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Mermaid Consultants</title>
        <meta name="description" content="Get in touch with Mermaid Consultants for your marine engineering and naval architecture needs." />
      </Helmet>

      <div className="contact-page">
        {/* Page Header */}
        <section className="contact-header">
          <div className="container">
            <h1 className="contact-title">Get in <span>Touch</span></h1>
            <p className="contact-subtitle">
              Reach out to our team of experts to discuss your next marine or offshore project.
            </p>
          </div>
        </section>

        <section className="contact-content-section container">
          <div className="contact-grid">
            
            {/* Contact Information */}
            <div className="contact-info-panel fade-in-left">
              <h2>Contact Information</h2>
              <p className="info-desc">
                Whether you have a question about our services, need a project consultation, or want to explore partnership opportunities, we are ready to answer all your questions.
              </p>

              <div className="info-cards">
                <div className="info-card">
                  <div className="icon-circle">
                    <MapPin size={24} />
                  </div>
                  <div className="info-content">
                    <h3>Headquarters</h3>
                    <p>A-702, Shelton Sapphire,<br />Sector 15, CBD Belapur,<br />Navi Mumbai - 400614, India</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="icon-circle">
                    <Phone size={24} />
                  </div>
                  <div className="info-content">
                    <h3>Phone</h3>
                    <p>+91 22 4970 2058</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="icon-circle">
                    <Mail size={24} />
                  </div>
                  <div className="info-content">
                    <h3>Email</h3>
                    <p>info@mermaidconsultants.com</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="icon-circle">
                    <Clock size={24} />
                  </div>
                  <div className="info-content">
                    <h3>Business Hours</h3>
                    <p>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday & Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-panel fade-in-right">
              <h2>Send a Message</h2>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input type="text" id="firstName" placeholder="John" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" placeholder="Doe" required />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" placeholder="john@company.com" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" placeholder="+91 0000 000000" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select id="subject" required defaultValue="">
                    <option value="" disabled>Select an inquiry type</option>
                    <option value="naval">Naval Architecture</option>
                    <option value="offshore">Offshore Engineering</option>
                    <option value="conversion">Ship Conversion</option>
                    <option value="other">General Inquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows="5" placeholder="How can we help you?" required></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="map-section fade-in-up">
          <div className="map-container">
            <iframe
              title="Mermaid Consultants Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.859666014468!2d73.02321431526435!3d19.025883287116743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c390a36e52c7%3A0x6b8bc71ff4b9f056!2sShelton%20Sapphire!5e0!3m2!1sen!2sin!4v1689246330456!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
