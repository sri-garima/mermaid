import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Briefcase, ArrowRight, Zap, Users, GraduationCap, Clock } from 'lucide-react';
import './Careers.css';
import careersBg from '../assets/careers_bg.png';

const Careers = () => {
  const jobs = [
    {
      id: 1,
      title: 'Junior Naval Architect',
      type: 'Full-time',
      location: 'Navi Mumbai, India',
      description: 'Join our ship design team to assist in the conceptual and detailed design of commercial and offshore vessels.',
      tags: ['AutoCAD', 'Maxsurf', 'Stability Analysis']
    },
    {
      id: 2,
      title: 'Offshore Structural Engineer',
      type: 'Full-time',
      location: 'Navi Mumbai / Hybrid',
      description: 'Looking for a passionate engineer to perform structural analysis and design for fixed and floating offshore platforms.',
      tags: ['SACS', 'ANSYS', 'Steel Design']
    },
    {
      id: 3,
      title: 'Marine Draftsman',
      type: 'Full-time',
      location: 'Navi Mumbai, India',
      description: 'Create detailed 2D/3D fabrication drawings for ship conversions and new builds.',
      tags: ['AutoCAD 3D', 'Rhino', 'Detailing']
    }
  ];

  return (
    <>
      <Helmet>
        <title>Careers | Mermaid Consultants</title>
        <meta name="description" content="Join Mermaid Consultants. We are a fast-growing marine engineering startup looking for passionate talent." />
      </Helmet>

      <div className="careers-page">
        {/* Careers Hero */}
        <section className="careers-hero" style={{ backgroundImage: `linear-gradient(rgba(10, 37, 64, 0.8), rgba(10, 37, 64, 0.9)), url(${careersBg})` }}>
          <div className="container">
            <h1 className="fade-in-up">Build the Future of <span>Marine Engineering</span></h1>
            <p className="careers-hero-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
              We are a fast-paced, innovative startup transforming naval architecture. Join us to solve complex challenges and grow your career.
            </p>
          </div>
        </section>

        {/* Culture Section */}
        <section className="culture-section container">
          <div className="culture-header">
            <h2>Why Join Our Startup?</h2>
            <p>At Mermaid Consultants, you are not just a number. You are a key player in a dynamic team where your ideas make an immediate impact.</p>
          </div>

          <div className="culture-grid">
            <div className="culture-card">
              <Zap className="culture-icon" size={32} />
              <h3>High Impact</h3>
              <p>Work directly on major international offshore projects from day one. Say goodbye to red tape.</p>
            </div>
            <div className="culture-card">
              <GraduationCap className="culture-icon" size={32} />
              <h3>Fast Growth</h3>
              <p>Accelerate your career with continuous learning, mentorship, and exposure to cutting-edge software.</p>
            </div>
            <div className="culture-card">
              <Users className="culture-icon" size={32} />
              <h3>Collaborative Culture</h3>
              <p>A flat hierarchy where everyone's voice is heard. We build great ships and great teams together.</p>
            </div>
          </div>
        </section>

        {/* Open Vacancies Section */}
        <section className="vacancies-section">
          <div className="container">
            <div className="vacancies-header">
              <h2>Open Positions</h2>
              <p>Ready to jump aboard? Explore our current opportunities.</p>
            </div>

            <div className="jobs-list">
              {jobs.map((job) => (
                <div key={job.id} className="job-card fade-in-up">
                  <div className="job-header">
                    <h3>{job.title}</h3>
                    <span className="job-type">{job.type}</span>
                  </div>
                  <div className="job-meta">
                    <span className="job-location"><Briefcase size={16} /> {job.location}</span>
                  </div>
                  <p className="job-desc">{job.description}</p>
                  <div className="job-tags">
                    {job.tags.map(tag => (
                      <span key={tag} className="job-tag">{tag}</span>
                    ))}
                  </div>
                  <button className="apply-btn">
                    Apply Now <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
            
            <div className="spontaneous-application">
              <h3>Don't see a perfect fit?</h3>
              <p>We're always looking for talented engineers and visionaries. Send your resume to <strong>careers@mermaidconsultants.com</strong></p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Careers;
