import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Target, Users, Gem, Ship, Search, PenTool, Settings, CheckCircle, Headphones, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './About.css';

import heroBg from '../assets/about_hero.png';
import tankerImg from '../assets/about_tanker.png';
import osvImg from '../assets/about_osv.png';
import mooringImg from '../assets/about_mooring.png';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Mermaid Consultants</title>
        <meta name="description" content="Pioneering excellence in marine and offshore engineering since 2010." />
      </Helmet>

      <div className="about-page">
        {/* Hero Section */}
        <section className="about-hero" style={{ backgroundImage: `linear-gradient(rgba(10, 37, 64, 0.7), rgba(10, 37, 64, 0.8)), url(${heroBg})` }}>
          <div className="container about-hero-content">
            <h1 className="fade-in-up">About Mermaid Consultants</h1>
            <p className="fade-in-up" style={{ animationDelay: '0.2s' }}>
              Pioneering excellence in marine and offshore engineering since 2010.
            </p>
          </div>
        </section>

        {/* Main Content Layout */}
        <section className="about-main-section about-container">
          <div className="about-layout-grid">
            
            {/* Left Column: Mission, Who We Are, Values */}
            <div className="about-left-col fade-in-up">
              
              <div className="info-block">
                <div className="info-icon">
                  <Target size={24} />
                </div>
                <div className="info-text">
                  <h3>Our Mission</h3>
                  <p>To provide innovative, safe, and cost-effective design and engineering solutions to the global maritime and offshore industry. We strive to set the industry standard for quality and reliability.</p>
                </div>
              </div>

              <div className="info-divider"></div>

              <div className="info-block">
                <div className="info-icon">
                  <Users size={24} />
                </div>
                <div className="info-text">
                  <h3>Who We Are</h3>
                  <p>Mermaid Consultants is a premier firm specializing in Naval Architecture, Marine Engineering, and Offshore Consultancy. With a team of highly experienced professionals, we have successfully delivered over 200 projects worldwide.</p>
                </div>
              </div>

              <div className="info-divider"></div>

              <div className="info-block">
                <div className="info-icon">
                  <Gem size={24} />
                </div>
                <div className="info-text">
                  <h3>Our Values</h3>
                  <ul className="values-list">
                    <li><strong>Excellence:</strong> We deliver nothing but the best in our designs and assessments.</li>
                    <li><strong>Innovation:</strong> Constantly adapting to modern technologies and green fuel concepts (like LNG).</li>
                    <li><strong>Safety:</strong> Strict adherence to global maritime safety standards.</li>
                  </ul>
                </div>
              </div>

            </div>

            {/* Middle Column: Cards & Process */}
            <div className="about-middle-col">
              
              {/* Service Cards */}
              <div className="service-cards-grid">
                
                <div className="service-card fade-in-up" style={{ animationDelay: '0.1s' }}>
                  <img src={tankerImg} alt="Tanker Design" />
                  <div className="service-card-content">
                    <h4>Tanker Design</h4>
                    <p>Concept to detailed design of tankers for LNG, LPG, Crude Oil and Product Carriers.</p>
                  </div>
                </div>

                <div className="service-card fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <img src={osvImg} alt="Offshore Support Vessels" />
                  <div className="service-card-content">
                    <h4>Offshore Support Vessels</h4>
                    <p>Specialized design of OSVs including AHTS, PSVs, FSVs and platform supply vessels.</p>
                  </div>
                </div>

              </div>

              {/* How We Work Section */}
              <div className="how-we-work-section fade-in-up" style={{ animationDelay: '0.4s' }}>
                <h3>How We Work</h3>
                <div className="process-flow">
                  
                  <div className="process-step">
                    <div className="step-icon"><Search size={20} /></div>
                    <h4>1. Understand</h4>
                    <p>We listen, analyze, and understand your goals and challenges.</p>
                  </div>
                  
                  <div className="step-connector"></div>

                  <div className="process-step">
                    <div className="step-icon"><PenTool size={20} /></div>
                    <h4>2. Design</h4>
                    <p>Our experts create innovative, efficient, and compliant designs.</p>
                  </div>

                  <div className="step-connector"></div>

                  <div className="process-step">
                    <div className="step-icon"><Settings size={20} /></div>
                    <h4>3. Analyze</h4>
                    <p>Advanced simulations and analysis ensure safety, reliability and performance.</p>
                  </div>

                  <div className="step-connector"></div>

                  <div className="process-step">
                    <div className="step-icon"><CheckCircle size={20} /></div>
                    <h4>4. Deliver</h4>
                    <p>Timely delivery with quality, safety, and cost-effectiveness.</p>
                  </div>

                  <div className="step-connector"></div>

                  <div className="process-step">
                    <div className="step-icon"><Headphones size={20} /></div>
                    <h4>5. Support</h4>
                    <p>We stand by our clients with continuous support and improvement.</p>
                  </div>

                </div>
              </div>

            </div>

            {/* Right Column: CTA Panel */}
            <div className="about-right-col fade-in-up" style={{ animationDelay: '0.5s' }}>
              <div className="cta-vertical-panel">
                <div className="cta-icon">
                  <Ship size={32} />
                </div>
                <h3>Engineering Solutions That Drive Performance</h3>
                <p>We combine engineering excellence with practical experience to deliver solutions that perform in the real world.</p>
                <Link to="/projects" className="cta-link-btn">
                  VIEW OUR PROJECTS <ArrowRight size={16} />
                </Link>
              </div>
            </div>

          </div>
        </section>
      </div>
    </>
  );
};

export default About;
