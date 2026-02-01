import React from 'react';
import { Link } from 'react-router-dom';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';

interface HomePageProps {
  language: Language;
}

const HomePage: React.FC<HomePageProps> = ({ language }) => {
  const t = getTranslation(language);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>{t.hero.title}</h1>
          <p>{t.hero.subtitle}</p>
          <p>{t.home.ourServicesDesc}</p>
          <div style={{ marginTop: '2rem' }}>
            <Link to="/services" className="btn btn-primary" style={{ marginRight: '1rem' }}>
              {t.hero.button}
            </Link>
            <Link to="/destinations" className="btn btn-secondary">
              {t.home.popularDestinations}
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.home.ourServices}</h2>
            <p>{t.home.ourServicesDesc}</p>
          </div>
          
          <div className="features">
            <Link to="/services" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="feature-icon">🏥</div>
              <h3>{t.home.medicalTreatments}</h3>
              <p>{t.home.medicalTreatmentsDesc}</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#3498db' }}>{t.hero.button} →</p>
            </Link>
            
            <Link to="/services" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="feature-icon">✈️</div>
              <h3>{t.home.travelArrangements}</h3>
              <p>{t.home.travelArrangementsDesc}</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#3498db' }}>{t.hero.button} →</p>
            </Link>
            
            <Link to="/services" className="feature-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="feature-icon">🤝</div>
              <h3>{t.home.personalizedSupport}</h3>
              <p>{t.home.personalizedSupportDesc}</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#3498db' }}>{t.hero.button} →</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f5f5f5', margin: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.home.popularDestinations}</h2>
            <p>{t.home.popularDestinationsDesc}</p>
          </div>
          
          <div className="features">
            <Link to="/destinations" className="destination-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="feature-icon">🇨🇳</div>
              <h3>{t.home.beijing}</h3>
              <p>{t.home.beijingDesc}</p>
              <p>{t.home.beijingDetail}</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#3498db' }}>{t.hero.button} →</p>
            </Link>
            
            <Link to="/destinations" className="destination-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="feature-icon">🏙️</div>
              <h3>{t.home.shanghai}</h3>
              <p>{t.home.shanghaiDesc}</p>
              <p>{t.home.shanghaiDetail}</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#3498db' }}>{t.hero.button} →</p>
            </Link>
            
            <Link to="/destinations" className="destination-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="feature-icon">🌸</div>
              <h3>{t.home.guangzhou}</h3>
              <p>{t.home.guangzhouDesc}</p>
              <p>{t.home.guangzhouDetail}</p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#3498db' }}>{t.hero.button} →</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.home.testimonials}</h2>
            <p>{t.home.testimonialsDesc}</p>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">⭐⭐⭐⭐⭐</div>
              <p>{t.home.testimonial1}</p>
              <p style={{ marginTop: '1rem', fontWeight: '500' }}>{t.home.testimonial1Author}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⭐⭐⭐⭐⭐</div>
              <p>{t.home.testimonial2}</p>
              <p style={{ marginTop: '1rem', fontWeight: '500' }}>{t.home.testimonial2Author}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⭐⭐⭐⭐⭐</div>
              <p>{t.home.testimonial3}</p>
              <p style={{ marginTop: '1rem', fontWeight: '500' }}>{t.home.testimonial3Author}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '4rem 0', textAlign: 'center', backgroundColor: '#f5f5f5', margin: '4rem 0' }}>
        <div className="container">
          <h2>{t.home.readyToStart}</h2>
          <p>{t.home.readyToStartDesc}</p>
          <p>{t.home.ctaDesc}</p>
          <div style={{ marginTop: '2rem' }}>
            <Link to="/contact" className="btn btn-primary" style={{ marginRight: '1rem' }}>
              {t.home.contactUs}
            </Link>
            <Link to="/work-with-us" className="btn btn-secondary">
              {t.nav.workWithUs}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
