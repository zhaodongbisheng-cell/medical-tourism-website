import React from 'react';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';

interface DestinationsPageProps {
  language: Language;
}

const DestinationsPage: React.FC<DestinationsPageProps> = ({ language }) => {
  const t = getTranslation(language);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>{t.nav.destinations}</h1>
          <p>{t.destinations.subtitle}</p>
          <p>探索我们精选的中国医疗旅游目的地，每个目的地都提供独特的医疗服务和文化体验。</p>
        </div>
      </section>

      {/* Destinations Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>热门目的地</h2>
            <p>发现中国顶级的医疗旅游目的地，享受高质量的医疗服务和难忘的旅行体验</p>
          </div>
          
          <div className="features">
            <div className="destination-card">
              <div className="feature-icon">🇨🇳</div>
              <h3>{t.destinations.beijing}</h3>
              <p>{t.destinations.beijingDesc}</p>
              <p>北京作为中国的首都，拥有众多世界一流的医疗机构和顶尖的医学专家。在这里，您可以体验到传统中医与现代医学的完美结合，同时还能探索故宫、长城等丰富的历史文化景点。</p>
              <h4 style={{ marginTop: '1rem' }}>推荐治疗项目</h4>
              <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
                {t.destinations.beijingTreatments.map((treatment, index) => (
                  <li key={index}>{treatment}</li>
                ))}
              </ul>
            </div>
            
            <div className="destination-card">
              <div className="feature-icon">🏙️</div>
              <h3>{t.destinations.shanghai}</h3>
              <p>{t.destinations.shanghaiDesc}</p>
              <p>上海是中国最国际化的城市之一，拥有多家通过国际认证的医疗机构。外滩、东方明珠等著名景点让您在接受治疗的同时，感受这座现代化都市的独特魅力。</p>
              <h4 style={{ marginTop: '1rem' }}>推荐治疗项目</h4>
              <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
                {t.destinations.shanghaiTreatments.map((treatment, index) => (
                  <li key={index}>{treatment}</li>
                ))}
              </ul>
            </div>
            
            <div className="destination-card">
              <div className="feature-icon">🌸</div>
              <h3>{t.destinations.guangzhou}</h3>
              <p>{t.destinations.guangzhouDesc}</p>
              <p>广州在美容整形和传统医学领域享有盛誉。珠江新城、广州塔等现代景观与岭南文化相融合，为您提供舒适的医疗旅游体验。</p>
              <h4 style={{ marginTop: '1rem' }}>推荐治疗项目</h4>
              <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
                {t.destinations.guangzhouTreatments.map((treatment, index) => (
                  <li key={index}>{treatment}</li>
                ))}
              </ul>
            </div>
            
            <div className="destination-card">
              <div className="feature-icon">🚀</div>
              <h3>{t.destinations.shenzhen}</h3>
              <p>{t.destinations.shenzhenDesc}</p>
              <p>深圳作为中国科技创新中心，拥有先进的医疗研究设施和技术。世界之窗、欢乐谷等主题公园让您在康复期间享受愉快的时光。</p>
              <h4 style={{ marginTop: '1rem' }}>推荐治疗项目</h4>
              <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
                {t.destinations.shenzhenTreatments.map((treatment, index) => (
                  <li key={index}>{treatment}</li>
                ))}
              </ul>
            </div>
            
            <div className="destination-card">
              <div className="feature-icon">🐼</div>
              <h3>{t.destinations.chengdu}</h3>
              <p>{t.destinations.chengduDesc}</p>
              <p>成都以传统中医和健康养生闻名于世。大熊猫基地、锦里古街等景点让您在接受中医治疗的同时，体验悠闲的成都生活方式。</p>
              <h4 style={{ marginTop: '1rem' }}>推荐治疗项目</h4>
              <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
                {t.destinations.chengduTreatments.map((treatment, index) => (
                  <li key={index}>{treatment}</li>
                ))}
              </ul>
            </div>
            
            <div className="destination-card">
              <div className="feature-icon">🏞️</div>
              <h3>{t.destinations.hangzhou}</h3>
              <p>{t.destinations.hangzhouDesc}</p>
              <p>杭州以其美丽的西湖和优质的医疗服务而著称。西湖、灵隐寺等风景名胜为您提供宁静的康复环境，让您在治疗期间身心放松。</p>
              <h4 style={{ marginTop: '1rem' }}>推荐治疗项目</h4>
              <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
                {t.destinations.hangzhouTreatments.map((treatment, index) => (
                  <li key={index}>{treatment}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f5f5f5', margin: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>为什么选择我们的医疗旅游服务</h2>
            <p>我们为您提供专业、安全、舒适的医疗旅游体验</p>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🏥</div>
              <h3>优质医疗服务</h3>
              <p>我们与全球顶级医疗机构合作，确保您获得高质量的医疗服务。</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>精选目的地</h3>
              <p>我们精选全球最适合医疗旅游的目的地，为您提供最佳的治疗和旅行体验。</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>透明定价</h3>
              <p>我们提供透明的价格结构，无隐藏费用，让您的预算规划更加轻松。</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>全程支持</h3>
              <p>我们的专业团队全程陪伴您，为您提供全方位的支持和服务。</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2>{t.destinations.readyToChoose}</h2>
          <p>{t.destinations.readyToChooseDesc}</p>
          <p>无论您选择哪个目的地，我们都能为您提供个性化的医疗旅游方案，确保您获得最佳的治疗效果和旅行体验。</p>
          <a href="/contact" className="btn btn-primary" style={{ textDecoration: 'none' }}>{t.home.contactUs}</a>
        </div>
      </section>
    </div>
  );
};

export default DestinationsPage;
