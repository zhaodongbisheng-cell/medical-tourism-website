import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ language, onLanguageChange }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const t = getTranslation(language);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          {t.nav.logo}
        </Link>
        
        <ul className="nav-links">
          <li>
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
              {t.nav.home}
            </Link>
          </li>
          <li>
            <Link to="/services" className={location.pathname === '/services' ? 'active' : ''}>
              {t.nav.services}
            </Link>
          </li>
          <li>
            <Link to="/destinations" className={location.pathname === '/destinations' ? 'active' : ''}>
              {t.nav.destinations}
            </Link>
          </li>
          <li>
            <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>
              {t.nav.about}
            </Link>
          </li>
          <li>
            <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>
              {t.nav.contact}
            </Link>
          </li>
          <li>
            <Link to="/work-with-us" className={location.pathname === '/work-with-us' ? 'active' : ''}>
              {t.nav.workWithUs}
            </Link>
          </li>
        </ul>
        
        <select 
          className="language-select"
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as Language)}
        >
          <option value="zh">{t.nav.chinese}</option>
          <option value="en">{t.nav.english}</option>
          <option value="ko">{t.nav.korean}</option>
        </select>
      </div>
    </nav>
  );
};

export default Navbar;
