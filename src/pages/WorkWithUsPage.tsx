import React, { useState } from 'react';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';
import axios from 'axios';

interface WorkWithUsPageProps {
  language: Language;
}

const WorkWithUsPage: React.FC<WorkWithUsPageProps> = ({ language }) => {
  const t = getTranslation(language);
  
  // 表单状态
  const [formData, setFormData] = useState({
    facilityName: '',
    contactPerson: '',
    email: '',
    phone: '',
    country: '',
    services: ''
  });
  
  // 提交状态
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError('');
    
    try {
      const response = await axios.post('/api/forms/partner-application', formData);
      console.log('Application submitted successfully:', response.data);
      setSubmitSuccess(true);
      // 重置表单
      setFormData({
        facilityName: '',
        contactPerson: '',
        email: '',
        phone: '',
        country: '',
        services: ''
      });
      // 3秒后清除成功消息
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      console.error('Error submitting application:', error);
      setSubmitError('Failed to submit application. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>{t.workWithUs.title}</h1>
          <p>{t.workWithUs.subtitle}</p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="work-with-us">
        <div className="container">
          <div className="section-title">
            <h2>{t.workWithUs.benefits}</h2>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>{t.workWithUs.benefit1}</h3>
              <p>Gain access to our extensive network of patients seeking medical treatments abroad.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>{t.workWithUs.benefit2}</h3>
              <p>Increase your visibility among potential international patients through our platform.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📋</div>
              <h3>{t.workWithUs.benefit3}</h3>
              <p>Streamline your patient referral process with our easy-to-use management tools.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📣</div>
              <h3>{t.workWithUs.benefit4}</h3>
              <p>Receive marketing support and take advantage of promotional opportunities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f5f5f5', margin: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.workWithUs.howItWorks}</h2>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">1️⃣</div>
              <h3>{t.workWithUs.step1}</h3>
              <p>Complete our online application form with your healthcare facility details.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">2️⃣</div>
              <h3>{t.workWithUs.step2}</h3>
              <p>Our team reviews your application and assesses your eligibility.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">3️⃣</div>
              <h3>{t.workWithUs.step3}</h3>
              <p>We conduct a quality assessment to ensure you meet our standards.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">4️⃣</div>
              <h3>{t.workWithUs.step4}</h3>
              <p>Once approved, you become part of our trusted network of providers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-title">
            <h2>{t.workWithUs.applyNow}</h2>
          </div>
          
          <div className="card">
            {/* 提交成功消息 */}
            {submitSuccess && (
              <div style={{ padding: '1rem', backgroundColor: '#d4edda', color: '#155724', borderRadius: '8px', marginBottom: '1rem' }}>
                Application submitted successfully!
              </div>
            )}
            
            {/* 提交错误消息 */}
            {submitError && (
              <div style={{ padding: '1rem', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '8px', marginBottom: '1rem' }}>
                {submitError}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="facilityName">{t.workWithUs.facilityName}</label>
                <input 
                  type="text" 
                  id="facilityName" 
                  name="facilityName"
                  value={formData.facilityName}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="contactPerson">{t.workWithUs.contactPerson}</label>
                <input 
                  type="text" 
                  id="contactPerson" 
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">{t.workWithUs.email}</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">{t.workWithUs.phone}</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="country">{t.workWithUs.country}</label>
                <select 
                  id="country" 
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">{t.workWithUs.selectCountry}</option>
                  <option value="turkey">Turkey</option>
                  <option value="thailand">Thailand</option>
                  <option value="southkorea">South Korea</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="services">{t.workWithUs.servicesOffered}</label>
                <textarea 
                  id="services" 
                  name="services"
                  rows={4} 
                  value={formData.services}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : t.workWithUs.applyNow}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2>{t.workWithUs.contactUs}</h2>
          <p>If you have any questions about partnering with us, please don't hesitate to contact our team.</p>
          <a href="mailto:partners@medglobal.com" className="btn btn-secondary">
            {t.workWithUs.contactUs}
          </a>
        </div>
      </section>
    </div>
  );
};

export default WorkWithUsPage;
