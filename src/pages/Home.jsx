import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Ship, ShieldCheck, Waves, LineChart, FileText, Download } from 'lucide-react';
import './Home.css';
import heroBg from '../assets/sunrise_ship_hero.png';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Mermaid Consultants | Engineering the Oceans of Tomorrow</title>
        <meta name="description" content="Expertise in naval architecture, marine structural design and offshore engineering for a safer, smarter and sustainable maritime future." />
      </Helmet>

      <section className="hero-section" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="hero-overlay"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Engineering <br />
              the Oceans of <br />
              <span className="text-highlight">Tomorrow</span>
            </h1>
            <p className="hero-subtitle">
              Expertise in naval architecture, marine structural design<br />
              and offshore engineering for a safer, smarter and<br />
              sustainable maritime future.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-primary">
                EXPLORE SERVICES <ArrowRight size={16} />
              </Link>
              <Link to="/projects" className="btn btn-white">
                VIEW PROJECTS <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Overlapping Cards Container inside Hero section context */}
        <div className="container hero-cards-container">
          <div className="services-overlap-grid">
            
            {/* Card 1 */}
            <div className="service-feature-card">
              <div className="card-icon">
                <Ship size={36} strokeWidth={1.5} />
              </div>
              <div className="card-info">
                <h3>Naval Architecture</h3>
                <p>Concept to class design of ships and marine structures.</p>
                <Link to="/services" className="card-link">Learn More <ArrowRight size={14} /></Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="service-feature-card">
              <div className="card-icon">
                <ShieldCheck size={36} strokeWidth={1.5} />
              </div>
              <div className="card-info">
                <h3>Marine Structural Design</h3>
                <p>Advanced structural engineering and finite element analysis.</p>
                <Link to="/services" className="card-link">Learn More <ArrowRight size={14} /></Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="service-feature-card">
              <div className="card-icon">
                <Waves size={36} strokeWidth={1.5} />
              </div>
              <div className="card-info">
                <h3>Offshore Engineering</h3>
                <p>Design and analysis of offshore structures and facilities.</p>
                <Link to="/services" className="card-link">Learn More <ArrowRight size={14} /></Link>
              </div>
            </div>

            {/* Card 4 */}
            <div className="service-feature-card">
              <div className="card-icon">
                <LineChart size={36} strokeWidth={1.5} />
              </div>
              <div className="card-info">
                <h3>Analysis & Simulation</h3>
                <p>Performance prediction using advanced CAE tools.</p>
                <Link to="/services" className="card-link">Learn More <ArrowRight size={14} /></Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Brochure Section */}
      <section className="brochure-section">
        <div className="container brochure-container">
          <div className="brochure-left">
            <div className="brochure-icon">
              <FileText size={32} />
            </div>
            <div className="brochure-text">
              <h2>MERMAID CONSULTANTS BROCHURE</h2>
              <p>Explore our capabilities, experience and projects.</p>
            </div>
          </div>
          <div className="brochure-right">
            <button className="btn btn-outline-white">
              <Download size={16} /> DOWNLOAD BROCHURE
            </button>
          </div>
        </div>
      </section>

    </>
  );
};

export default Home;
