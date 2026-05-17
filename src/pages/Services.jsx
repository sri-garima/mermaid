import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle, Award, Globe, Settings, ChevronRight, Anchor, Target, Ship, Navigation, Droplet, Map } from 'lucide-react';
import './Services.css';

const Services = () => {
  const shipDesignServices = [
    {
      name: "Modular Self Elevating Units",
      desc: "Design of spud barge, modular barge, modular pontoon, spud jack up barge",
      image: "/images/card_modular_unit_1778019513069.png",
      icon: <Target size={24} />
    },
    {
      name: "Barge Designs",
      desc: "Design of Dumb barge, deck barge, Hopper split barge, Offshore support barge",
      image: "/images/card_barge_1778019527127.png",
      icon: <Ship size={24} />
    },
    {
      name: "Tugs Design",
      desc: "Design of various tug boats i.e harbour tugs, offshore tugs, terminal tugs, tractor tugs",
      image: "/images/card_tugs_1778019546425.png",
      icon: <Anchor size={24} />
    },
    {
      name: "Boats Design",
      desc: "Design of High speed craft, mooring boat, patrol craft, and other designs",
      image: "/images/card_boats_1778019565597.png",
      icon: <Navigation size={24} />
    },
    {
      name: "Tanker Designs",
      desc: "Design and Engineering of Bunker vessel, product tanker, lube oil carriers",
      image: "/images/card_tanker_1778019582253.png",
      icon: <Droplet size={24} />
    },
    {
      name: "FPSO Design",
      desc: "Basic & FEED for FPSO, including basic, detail and conversion engineering",
      image: "/images/card_fpso_1778019604555.png",
      icon: <Settings size={24} />
    },
    {
      name: "Offshore Support Vessels",
      desc: "Design of offshore support vessels, OSV, PSV, MPV, diving support vessel",
      image: "/images/card_osv_1778019620298.png",
      icon: <Ship size={24} />
    },
    {
      name: "LNG Vessel Design",
      desc: "Design of Inland LNG fuelled vessels, dual fuel concepts LNG vessels",
      image: "/images/card_lng_1778019634527.png",
      icon: <Map size={24} />
    }
  ];

  const offshoreServices = [
    {
      name: "Mooring Analysis",
      desc: "Mooring design & analysis for offshore barges, semi subs, drillships and many more",
      image: "/images/card_mooring_1778019654578.png",
      icon: <Anchor size={24} />
    },
    {
      name: "Transportation & Installation",
      desc: "Transportation & Installation for jackets and topsides, heavy cargo",
      image: "/images/card_transport_1778019672883.png",
      icon: <Globe size={24} />
    },
    {
      name: "Offshore Heavy Lifting",
      desc: "Complete engineering solution for heavy offshore lifting",
      image: "/images/card_heavy_lift_1778019689129.png",
      icon: <Settings size={24} />
    }
  ];

  return (
    <>
      <Helmet>
        <title>Services | Mermaid Consultants</title>
        <meta name="description" content="Explore our extensive range of services including Ship Design, Offshore Engineering, and Marine Consultancy." />
      </Helmet>

      <div className="services-page">
        {/* 1. Hero Section */}
        <section className="services-hero">
          <div className="services-hero-overlay"></div>
          <div className="container services-hero-content">
            <div className="services-hero-text">
              <span className="hero-label">OUR SERVICES</span>
              <h1 className="hero-title">Marine & Offshore Engineering Solutions</h1>
              <p className="hero-subtitle">Comprehensive engineering and design solutions for the marine and offshore industries.</p>
              
              <div className="hero-stats-grid">
                <div className="hero-stat-item">
                  <div className="stat-icon-wrapper">
                    <CheckCircle size={28} className="stat-icon" />
                  </div>
                  <div className="stat-text">
                    <strong>300+</strong>
                    <span>Projects Delivered</span>
                  </div>
                </div>
                <div className="hero-stat-item">
                  <div className="stat-icon-wrapper">
                    <Award size={28} className="stat-icon" />
                  </div>
                  <div className="stat-text">
                    <strong>15+</strong>
                    <span>Years of Excellence</span>
                  </div>
                </div>
                <div className="hero-stat-item">
                  <div className="stat-icon-wrapper">
                    <Globe size={28} className="stat-icon" />
                  </div>
                  <div className="stat-text">
                    <strong>Global</strong>
                    <span>Clientele</span>
                  </div>
                </div>
                <div className="hero-stat-item">
                  <div className="stat-icon-wrapper">
                    <Settings size={28} className="stat-icon" />
                  </div>
                  <div className="stat-text">
                    <strong>End-to-End</strong>
                    <span>Engineering Solutions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <section className="container services-main-section">
          
          <div className="services-main-layout">
            
            {/* Left Content: Ship Design Grid */}
            <div className="services-left-content">
              <div className="section-header">
                <h2>SHIP DESIGN AND SHIP CONVERSION</h2>
              </div>
              
              <div className="services-grid ship-design-grid">
                {shipDesignServices.map((service, idx) => (
                  <div key={idx} className="service-card modern-card">
                    <div className="card-image-wrapper">
                      <img src={service.image} alt={service.name} className="card-image" />
                    </div>
                    <div className="card-icon-overlay">
                      {service.icon}
                    </div>
                    <div className="card-content-wrapper">
                      <h3 className="card-title">{service.name}</h3>
                      <p className="card-desc">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Offshore Engineering Section (Below Ship Design) */}
              <div className="section-header offshore-header">
                <h2>OFFSHORE ENGINEERING</h2>
              </div>
              
              <div className="services-grid offshore-grid">
                {offshoreServices.map((service, idx) => (
                  <div key={idx} className="service-card modern-card">
                    <div className="card-image-wrapper">
                      <img src={service.image} alt={service.name} className="card-image" />
                    </div>
                    <div className="card-icon-overlay">
                      {service.icon}
                    </div>
                    <div className="card-content-wrapper">
                      <h3 className="card-title">{service.name}</h3>
                      <p className="card-desc">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Feature Panel */}
            <div className="services-right-panel">
              <div className="sticky-feature-card">
                <div className="feature-card-content">
                  <span className="feature-label">OUR COMMITMENT</span>
                  <h3 className="feature-title">Engineering Solutions That Drive Performance</h3>
                  <div className="feature-divider"></div>
                  <p className="feature-desc">
                    We combine innovation, experience, and advanced technology to deliver safe, efficient, and cost-effective solutions across marine and offshore projects.
                  </p>
                  <button className="btn-feature">
                    DISCUSS YOUR PROJECT <ChevronRight size={18} />
                  </button>
                </div>
                <div className="feature-card-bg-art">
                  <Ship size={240} strokeWidth={0.5} className="blueprint-icon" />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="services-bottom-cta">
          <div className="cta-overlay"></div>
          <div className="container cta-content">
            <span className="cta-label">LET'S BUILD TOGETHER</span>
            <h2 className="cta-title">Engineering excellence. Delivered reliably.</h2>
            <p className="cta-subtitle">From concept to completion, we provide innovative and cost-effective solutions tailored to your needs.</p>
            <button className="btn-cta-primary">
              VIEW OUR PROJECTS <ChevronRight size={18} />
            </button>
          </div>
        </section>

      </div>
    </>
  );
};

export default Services;
