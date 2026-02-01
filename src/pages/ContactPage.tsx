import React, { useState } from 'react';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';
import axios from 'axios';

interface ContactPageProps {
  language: Language;
}

const ContactPage: React.FC<ContactPageProps> = ({ language }) => {
  const t = getTranslation(language);
  
  // 表单状态
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  // 提交状态
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
      const response = await axios.post('/api/forms/contact', formData);
      console.log('Form submitted successfully:', response.data);
      setSubmitSuccess(true);
      // 重置表单
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      // 3秒后清除成功消息
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('Failed to submit form. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>{t.nav.contact}</h1>
          <p>{t.contact.subtitle}</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="work-with-us">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Contact Form */}
            <div className="card">
              <h2>{t.contact.sendUsAMessage}</h2>
              
              {/* 提交成功消息 */}
              {submitSuccess && (
                <div style={{ padding: '1rem', backgroundColor: '#d4edda', color: '#155724', borderRadius: '8px', marginBottom: '1rem' }}>
                  Form submitted successfully!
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
                  <label htmlFor="name">{t.contact.name}</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">{t.contact.email}</label>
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
                  <label htmlFor="subject">{t.contact.subject}</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">{t.contact.message}</label>
                  <textarea 
                    id="message" 
                    name="message"
                    rows={4} 
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : t.contact.sendMessage}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="card">
              <h2>{t.contact.contactInformation}</h2>
              <p>{t.contact.contactInfoDesc}</p>
              
              <div style={{ marginTop: '2rem' }}>
                <h3>{t.contact.email}</h3>
                <p>{t.contact.emailAddress}</p>
              </div>
              
              <div style={{ marginTop: '1rem' }}>
                <h3>{t.contact.phone}</h3>
                <p>{t.contact.phoneNumber}</p>
              </div>
              
              <div style={{ marginTop: '1rem' }}>
                <h3>{t.contact.address}</h3>
                <p>{t.contact.addressDetail}</p>
              </div>
              
              <div style={{ marginTop: '2rem' }}>
                <h3>{t.contact.businessHours}</h3>
                <p>{t.contact.mondayFriday}</p>
                <p>{t.contact.saturday}</p>
                <p>{t.contact.sunday}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section style={{ padding: '4rem 0', margin: '4rem 0' }}>
        <div className="container">
          <div className="card">
            <h2>{t.contact.ourLocation}</h2>
            <div style={{ width: '100%', height: '400px', backgroundColor: '#f0f0f0', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <p>{t.contact.mapPlaceholder}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
