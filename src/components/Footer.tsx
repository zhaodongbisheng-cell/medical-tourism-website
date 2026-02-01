import React from 'react';
import { Link } from 'react-router-dom';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';

interface FooterProps {
  language: Language;
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const t = getTranslation(language);

  return (
    <footer>
      <div className="container footer-content">
        <div className="footer-section">
          <h3>{t.footer.about}</h3>
          <p>{t.footer.aboutDesc}</p>
        </div>
        
        <div className="footer-section">
          <h3>{t.footer.services}</h3>
          <ul>
            <li><Link to="/services">{t.nav.services}</Link></li>
            <li><Link to="/destinations">{t.nav.destinations}</Link></li>
            <li><Link to="/work-with-us">{t.nav.workWithUs}</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>{t.footer.links}</h3>
          <ul>
            <li><Link to="/">{t.nav.home}</Link></li>
            <li><Link to="/about">{t.nav.about}</Link></li>
            <li><Link to="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>{t.footer.contact}</h3>
          <p>{t.footer.email}</p>
          <p>{t.footer.phone}</p>
          <p>{t.footer.address}</p>
        </div>
      </div>
      
      <div className="container footer-bottom">
        <p>{t.footer.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
