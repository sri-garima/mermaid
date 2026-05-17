import { Link, useLocation } from 'react-router-dom';
import { Anchor, ChevronDown } from 'lucide-react';
import './Header.css';

const Header = () => {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'HOME' },
    { path: '/about', label: 'ABOUT US' },
    { path: '/services', label: 'SERVICES', hasDropdown: true },
    { path: '/projects', label: 'PROJECTS' },
    { path: '/careers', label: 'CAREERS' },
    { path: '/news', label: 'NEWS' },
    { path: '/contact', label: 'CONTACT' },
  ];

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          <Anchor size={32} strokeWidth={2.5} color="var(--color-primary)" />
          <div className="logo-text">
            <span className="logo-title">MERMAID</span>
            <span className="logo-subtitle">CONSULTANTS</span>
          </div>
        </Link>
        
        <nav className="main-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link 
                  to={link.path} 
                  className={location.pathname === link.path ? 'active' : ''}
                >
                  {link.label} {link.hasDropdown && <ChevronDown size={14} className="dropdown-icon" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link to="/contact" className="btn btn-primary header-cta">
          GET IN TOUCH
        </Link>
      </div>
    </header>
  );
};

export default Header;
