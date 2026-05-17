import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Calendar, ArrowRight, TrendingUp, Tag, Search } from 'lucide-react';
import './News.css';

import news1 from '../assets/news_1.png';
import news2 from '../assets/news_2.png';
import news3 from '../assets/news_3.png';

const newsArticles = [
  {
    id: 1,
    title: 'Mermaid Consultants Pioneers New Wind-Propulsion Analysis for Cargo Ships',
    excerpt: 'As the maritime industry pushes for zero emissions, our latest aerodynamic study reveals a 15% efficiency gain in rigid wing sail implementations for ultra-large container vessels.',
    date: 'May 12, 2026',
    category: 'Green Tech',
    image: news1,
    featured: true
  },
  {
    id: 2,
    title: 'Offshore Wind Farm Installation Vessel Design Approved by DNV',
    excerpt: 'Our structural engineering team has successfully secured Class Approval in Principle (AiP) from DNV for a next-generation offshore wind turbine installation vessel.',
    date: 'April 28, 2026',
    category: 'Offshore',
    image: news2,
    featured: false
  },
  {
    id: 3,
    title: 'The Future of Autonomous Surface Vessels in Commercial Shipping',
    excerpt: 'Exploring the regulatory challenges and sensor-fusion redundancy requirements for unmanned surface vessels operating in congested shipping lanes.',
    date: 'April 15, 2026',
    category: 'Innovation',
    image: news3,
    featured: false
  },
  {
    id: 4,
    title: 'Industry Insights: Retrofitting Aging Tankers for FSO Operations',
    excerpt: 'A comprehensive look into the structural fatigue analysis required when converting 20-year-old VLCCs into Floating Storage and Offloading units.',
    date: 'March 30, 2026',
    category: 'Conversion',
    image: news2, // Reuse for placeholder
    featured: false
  },
  {
    id: 5,
    title: 'New IMO Carbon Intensity Indicator (CII) Regulations Explained',
    excerpt: 'How Mermaid Consultants is helping fleet owners navigate the latest IMO CII regulations through optimized hull form modifications and bulbous bow retrofits.',
    date: 'March 18, 2026',
    category: 'Regulatory',
    image: news1, // Reuse for placeholder
    featured: false
  }
];

const News = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const featuredArticle = newsArticles.find(article => article.featured);
  const regularArticles = newsArticles.filter(article => !article.featured && article.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <>
      <Helmet>
        <title>News & Insights | Mermaid Consultants</title>
        <meta name="description" content="Stay updated with the latest marine engineering news, offshore industry insights, and technology breakthroughs from Mermaid Consultants." />
      </Helmet>

      <div className="news-page">
        {/* News Header */}
        <section className="news-header">
          <div className="container">
            <h1 className="fade-in-up">Industry <span>Insights</span></h1>
            <p className="news-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
              The latest news, technological breakthroughs, and expert analysis from the forefront of marine and offshore engineering.
            </p>
          </div>
        </section>

        <div className="container news-container">
          
          {/* Main Content Area */}
          <div className="news-main-content">
            
            {/* Search Bar (Mobile/Tablet) */}
            <div className="news-search mobile-search">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                placeholder="Search articles..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Featured Article */}
            {searchTerm === '' && featuredArticle && (
              <div className="featured-article fade-in-up">
                <div className="featured-image-wrapper">
                  <img src={featuredArticle.image} alt={featuredArticle.title} className="featured-image" />
                  <div className="category-badge">{featuredArticle.category}</div>
                </div>
                <div className="featured-content">
                  <div className="article-meta">
                    <Calendar size={16} /> <span>{featuredArticle.date}</span>
                  </div>
                  <h2>{featuredArticle.title}</h2>
                  <p>{featuredArticle.excerpt}</p>
                  <button className="read-more-btn">
                    Read Full Article <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Articles Grid */}
            <div className="articles-grid">
              {regularArticles.length > 0 ? (
                regularArticles.map((article, index) => (
                  <div key={article.id} className="article-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="article-image-wrapper">
                      <img src={article.image} alt={article.title} className="article-image" />
                      <div className="category-badge small">{article.category}</div>
                    </div>
                    <div className="article-content">
                      <div className="article-meta">
                        <Calendar size={14} /> <span>{article.date}</span>
                      </div>
                      <h3>{article.title}</h3>
                      <p>{article.excerpt}</p>
                      <a href="#" className="article-link" onClick={(e) => e.preventDefault()}>
                        Read More
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <p>No articles found matching "{searchTerm}".</p>
                </div>
              )}
            </div>
            
            {/* Pagination Placeholder */}
            {regularArticles.length > 0 && (
              <div className="pagination">
                <button className="page-btn active">1</button>
                <button className="page-btn">2</button>
                <button className="page-btn">Next &raquo;</button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="news-sidebar fade-in-up" style={{ animationDelay: '0.3s' }}>
            
            {/* Search Widget */}
            <div className="sidebar-widget search-widget desktop-search">
              <h3>Search</h3>
              <div className="news-search">
                <Search className="search-icon" size={20} />
                <input 
                  type="text" 
                  placeholder="Keywords..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Categories Widget */}
            <div className="sidebar-widget categories-widget">
              <h3>Categories</h3>
              <ul>
                <li><a href="#"><Tag size={16}/> Green Tech <span>(12)</span></a></li>
                <li><a href="#"><Tag size={16}/> Offshore Engineering <span>(8)</span></a></li>
                <li><a href="#"><Tag size={16}/> Innovation <span>(15)</span></a></li>
                <li><a href="#"><Tag size={16}/> Ship Conversion <span>(6)</span></a></li>
                <li><a href="#"><Tag size={16}/> Regulatory <span>(4)</span></a></li>
              </ul>
            </div>

            {/* Trending Widget */}
            <div className="sidebar-widget trending-widget">
              <h3><TrendingUp size={20} /> Trending Now</h3>
              <div className="trending-list">
                <div className="trending-item">
                  <h4>Hydrogen Fuel Cells vs. LNG: The Naval Architect's Dilemma</h4>
                  <span>April 02, 2026</span>
                </div>
                <div className="trending-item">
                  <h4>Parametric Roll in Container Ships: Prevention Strategies</h4>
                  <span>March 22, 2026</span>
                </div>
                <div className="trending-item">
                  <h4>Deep Sea Mining Vessels: Engineering the Abyss</h4>
                  <span>February 14, 2026</span>
                </div>
              </div>
            </div>

            {/* Newsletter Widget */}
            <div className="sidebar-widget newsletter-widget">
              <h3>Subscribe</h3>
              <p>Get the latest engineering insights delivered directly to your inbox.</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email address" required />
                <button type="submit">Subscribe</button>
              </form>
            </div>

          </aside>
        </div>
      </div>
    </>
  );
};

export default News;
