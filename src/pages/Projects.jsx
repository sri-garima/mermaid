import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Filter } from 'lucide-react';
import './Projects.css';
import project1 from '../assets/project1.png';
import project2 from '../assets/project2.png';
import project3 from '../assets/project3.png';

const projectsData = [
  {
    id: 1,
    title: 'Offshore Platform Refit',
    category: 'Offshore',
    image: project1,
    description: 'Comprehensive structural refit and life extension of a major offshore oil platform in the North Sea.'
  },
  {
    id: 2,
    title: 'Cargo Vessel Conversion',
    category: 'Conversion',
    image: project2,
    description: 'Extensive conversion of a standard bulk carrier into a specialized heavy-lift transport vessel.'
  },
  {
    id: 3,
    title: 'Naval Frigate New Build',
    category: 'New Build',
    image: project3,
    description: 'Detailed structural design and hydrodynamic analysis for a modern, high-speed naval frigate.'
  },
  {
    id: 4,
    title: 'Deepwater Drillship Design',
    category: 'Offshore',
    image: project1,
    description: 'Concept design and feasibility study for a next-generation ultra-deepwater drillship.'
  },
  {
    id: 5,
    title: 'FSO Conversion Project',
    category: 'Conversion',
    image: project2,
    description: 'Conversion of an aging oil tanker into a floating storage and offloading (FSO) unit.'
  },
  {
    id: 6,
    title: 'Research Vessel Construction',
    category: 'New Build',
    image: project3,
    description: 'Full naval architecture package for a state-of-the-art polar research and exploration vessel.'
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Offshore', 'Conversion', 'New Build'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  return (
    <>
      <Helmet>
        <title>Projects & Portfolio | Mermaid Consultants</title>
        <meta name="description" content="Explore Mermaid Consultants' extensive portfolio of marine engineering, shipbuilding, and offshore projects." />
      </Helmet>
      
      <div className="projects-page">
        {/* Page Header */}
        <section className="projects-header">
          <div className="container">
            <h1 className="projects-title">Our <span>Projects</span></h1>
            <p className="projects-subtitle">
              Delivering engineering excellence across a diverse portfolio of complex marine and offshore challenges.
            </p>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="portfolio-section container">
          {/* Filter Navigation */}
          <div className="portfolio-filter-container">
            <div className="filter-icon-wrapper">
              <Filter size={18} />
              <span>Filter by Category:</span>
            </div>
            <div className="filter-buttons">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  className={`filter-btn ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card fade-in">
                <div className="project-image-wrapper">
                  <img src={project.image} alt={project.title} className="project-image" />
                  <div className="project-category-badge">{project.category}</div>
                  <div className="project-overlay">
                    <button className="view-project-btn">View Details</button>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.description}</p>
                  <a href="#" className="project-link" onClick={(e) => e.preventDefault()}>
                    Read Case Study <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Projects;
