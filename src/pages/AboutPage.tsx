import React from 'react';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';

interface AboutPageProps {
  language: Language;
}

const AboutPage: React.FC<AboutPageProps> = ({ language }) => {
  const t = getTranslation(language);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>{t.nav.about}</h1>
          <p>{t.about.subtitle}</p>
          <p>{t.about.heroDesc}</p>
        </div>
      </section>

      {/* About Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.about.aboutUs}</h2>
            <p>{t.about.aboutUsDesc}</p>
          </div>
          
          <div className="card">
            <h2>{t.about.ourMission}</h2>
            <p>
              {t.about.ourMissionDesc}
            </p>
            
            <h2 style={{ marginTop: '2rem' }}>{t.about.ourVision}</h2>
            <p>
              {t.about.ourVisionDesc}
            </p>
            
            <h2 style={{ marginTop: '2rem' }}>{t.about.ourValues}</h2>
            <div className="features" style={{ marginTop: '2rem' }}>
              <div className="feature-card">
                <div className="feature-icon">🏆</div>
                <h3>{t.about.quality}</h3>
                <p>{t.about.qualityDesc}</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🔍</div>
                <h3>{t.about.transparency}</h3>
                <p>{t.about.transparencyDesc}</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">❤️</div>
                <h3>{t.about.patientCare}</h3>
                <p>{t.about.patientCareDesc}</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">💰</div>
                <h3>{t.about.affordability}</h3>
                <p>{t.about.affordabilityDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f5f5f5', margin: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.about.ourTeam}</h2>
            <p>{t.about.ourTeamDesc}</p>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">👤</div>
              <h3>{t.about.team.member1}</h3>
              <p>{t.about.team.member1Title}</p>
              <p>{t.about.team.member1Desc1}</p>
              <p>{t.about.team.member1Desc2}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">👤</div>
              <h3>{t.about.team.member2}</h3>
              <p>{t.about.team.member2Title}</p>
              <p>{t.about.team.member2Desc1}</p>
              <p>{t.about.team.member2Desc2}</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">👤</div>
              <h3>{t.about.team.member3}</h3>
              <p>{t.about.team.member3Title}</p>
              <p>{t.about.team.member3Desc1}</p>
              <p>{t.about.team.member3Desc2}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our History Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.about.ourHistory}</h2>
            <p>{t.about.ourHistoryDesc}</p>
          </div>
          
          <div className="card">
            <div className="features" style={{ marginTop: '2rem' }}>
              <div className="feature-card">
                <div className="feature-icon">2018</div>
                <h3>{t.about.companyFounded}</h3>
                <p>{t.about.companyFoundedDesc}</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">2020</div>
                <h3>{t.about.globalExpansion}</h3>
                <p>{t.about.globalExpansionDesc}</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">2022</div>
                <h3>{t.about.serviceUpgrade}</h3>
                <p>{t.about.serviceUpgradeDesc}</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">2024</div>
                <h3>{t.about.technologyInnovation}</h3>
                <p>{t.about.technologyInnovationDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '4rem 0', textAlign: 'center', backgroundColor: '#f5f5f5', margin: '4rem 0' }}>
        <div className="container">
          <h2>{t.about.joinOurTeam}</h2>
          <p>{t.about.joinOurTeamDesc}</p>
          <p>{t.about.joinOurTeamDesc2}</p>
          <a href="/contact" className="btn btn-primary" style={{ textDecoration: 'none' }}>{t.about.careerOpportunities}</a>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
