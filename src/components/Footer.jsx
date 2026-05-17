import { Link } from 'react-router-dom';
import { Anchor, Globe, PlayCircle, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        {/* Column 1: Brand & Social */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo">
            <Anchor size={32} strokeWidth={2.5} color="var(--color-white)" />
            <div className="logo-text">
              <span className="logo-title">MERMAID</span>
              <span className="logo-subtitle">CONSULTANTS</span>
            </div>
          </Link>
          <p className="brand-desc">
            Providing naval architecture, marine structural design and offshore engineering solutions to clients across Southeast Asia and beyond.
          </p>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn"><Globe size={18} /></a>
            <a href="#" aria-label="YouTube"><PlayCircle size={18} /></a>
            <a href="#" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>

        {/* Column 2: Company */}
        <div className="footer-col">
          <h4>COMPANY</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/team">Our Team</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/news">News & Insights</Link></li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div className="footer-col">
          <h4>SERVICES</h4>
          <ul>
            <li><Link to="/services">Naval Architecture</Link></li>
            <li><Link to="/services">Marine Structural Design</Link></li>
            <li><Link to="/services">Offshore Engineering</Link></li>
            <li><Link to="/services">Analysis & Simulation</Link></li>
            <li><Link to="/services">Class & Statutory Support</Link></li>
          </ul>
        </div>

        {/* Column 4: Projects */}
        <div className="footer-col">
          <h4>PROJECTS</h4>
          <ul>
            <li><Link to="/projects">Vessel Design</Link></li>
            <li><Link to="/projects">Offshore Structures</Link></li>
            <li><Link to="/projects">Specialized Engineering</Link></li>
            <li><Link to="/projects">All Projects</Link></li>
          </ul>
        </div>

        {/* Column 5: Quick Links */}
        <div className="footer-col">
          <h4>QUICK LINKS</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 6: Contact */}
        <div className="footer-col contact-col">
          <h4>CONTACT US</h4>
          <div className="contact-item">
            <MapPin size={18} className="contact-icon" />
            <p>
              <strong>Mermaid Consultants</strong><br />
              A-702, Shelton Sapphire,<br />
              Sector 15, CBD Belapur,<br />
              Navi Mumbai - 400614, India
            </p>
          </div>
          <div className="contact-item">
            <Phone size={18} className="contact-icon" />
            <p>+91 22 4970 2058</p>
          </div>
          <div className="contact-item">
            <Mail size={18} className="contact-icon" />
            <p>info@mermaidconsultants.com</p>
          </div>
        </div>

      </div>

      <div className="footer-bottom container">
        <p>&copy; 2025 Mermaid Consultants. All Rights Reserved.</p>
        <div className="footer-bottom-links">
          <Link to="/privacy">Privacy Policy</Link>
          <span>|</span>
          <Link to="/terms">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
