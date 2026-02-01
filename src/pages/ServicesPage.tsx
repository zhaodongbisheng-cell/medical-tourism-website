import React from 'react';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';

interface ServicesPageProps {
  language: Language;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ language }) => {
  const t = getTranslation(language);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>{t.nav.services}</h1>
          <p>{t.services.subtitle}</p>
          <p>{t.services.heroDesc}</p>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.services.sectionTitle}</h2>
            <p>{t.services.sectionDesc}</p>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🏥</div>
              <h3>{t.services.medicalConsultations}</h3>
              <p>{t.services.medicalConsultationsDesc}</p>
              <p>{t.services.medicalConsultationsDetail}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚕️</div>
              <h3>{t.services.surgicalProcedures}</h3>
              <p>{t.services.surgicalProceduresDesc}</p>
              <p>{t.services.surgicalProceduresDetail}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💉</div>
              <h3>{t.services.cosmeticTreatments}</h3>
              <p>{t.services.cosmeticTreatmentsDesc}</p>
              <p>{t.services.cosmeticTreatmentsDetail}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🏖️</div>
              <h3>{t.services.wellnessPrograms}</h3>
              <p>{t.services.wellnessProgramsDesc}</p>
              <p>{t.services.wellnessProgramsDetail}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">✈️</div>
              <h3>{t.services.travelArrangements}</h3>
              <p>{t.services.travelArrangementsDesc}</p>
              <p>{t.services.travelArrangementsDetail}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>{t.services.personalAssistance}</h3>
              <p>{t.services.personalAssistanceDesc}</p>
              <p>{t.services.personalAssistanceDetail}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f5f5f5', margin: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.services.ourPackages}</h2>
            <p>{t.services.sectionDesc}</p>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div style={{ position: 'absolute', top: '0', right: '0', backgroundColor: '#3498db', color: 'white', padding: '0.5rem 1rem', borderRadius: '0 8px 0 8px', fontSize: '0.8rem' }}>{t.services.basicPackage}</div>
              <h3>{t.services.basicPackage}</h3>
              <p style={{ fontSize: '1.5rem', fontWeight: '700', margin: '1rem 0' }}>{t.services.basicPackagePrice}</p>
              <ul style={{ textAlign: 'left', marginBottom: '2rem' }}>
                {t.services.basicPackageItems.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
              <a href="/contact" className="btn btn-primary" style={{ textDecoration: 'none' }}>{t.services.choosePackage}</a>
            </div>
            
            <div className="feature-card">
              <div style={{ position: 'absolute', top: '0', right: '0', backgroundColor: '#2ecc71', color: 'white', padding: '0.5rem 1rem', borderRadius: '0 8px 0 8px', fontSize: '0.8rem' }}>{t.services.premiumPackage}</div>
              <h3>{t.services.premiumPackage}</h3>
              <p style={{ fontSize: '1.5rem', fontWeight: '700', margin: '1rem 0' }}>{t.services.premiumPackagePrice}</p>
              <ul style={{ textAlign: 'left', marginBottom: '2rem' }}>
                {t.services.premiumPackageItems.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
              <a href="/contact" className="btn btn-primary" style={{ textDecoration: 'none' }}>{t.services.choosePackage}</a>
            </div>
            
            <div className="feature-card">
              <div style={{ position: 'absolute', top: '0', right: '0', backgroundColor: '#e74c3c', color: 'white', padding: '0.5rem 1rem', borderRadius: '0 8px 0 8px', fontSize: '0.8rem' }}>{t.services.customPackage}</div>
              <h3>{t.services.customPackage}</h3>
              <p style={{ fontSize: '1.5rem', fontWeight: '700', margin: '1rem 0' }}>{t.services.customPackagePrice}</p>
              <ul style={{ textAlign: 'left', marginBottom: '2rem' }}>
                {t.services.customPackageItems.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
              <a href="/contact" className="btn btn-primary" style={{ textDecoration: 'none' }}>{t.services.contactUs}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.services.processTitle}</h2>
            <p>{t.services.processDesc}</p>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">1️⃣</div>
              <h3>{t.services.consultation}</h3>
              <p>{t.services.consultationDesc}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">2️⃣</div>
              <h3>{t.services.customization}</h3>
              <p>{t.services.customizationDesc}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">3️⃣</div>
              <h3>{t.services.travel}</h3>
              <p>{t.services.travelDesc}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">4️⃣</div>
              <h3>{t.services.medical}</h3>
              <p>{t.services.medicalDesc}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">5️⃣</div>
              <h3>{t.services.followUp}</h3>
              <p>{t.services.followUpDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '4rem 0', textAlign: 'center', backgroundColor: '#f5f5f5', margin: '4rem 0' }}>
        <div className="container">
          <h2>{t.services.readyToGetStarted}</h2>
          <p>{t.services.readyToGetStartedDesc}</p>
          <p>{t.services.ctaDesc}</p>
          <a href="/contact" className="btn btn-primary" style={{ textDecoration: 'none' }}>{t.services.contactUs}</a>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
