import React, { useState, useEffect, useCallback } from 'react';
import { Language } from '../types/language';
import { getTranslation } from '../utils/translations';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'pending' | 'processed';
}

interface PartnerApplication {
  id: number;
  facilityName: string;
  contactPerson: string;
  email: string;
  phone: string;
  country: string;
  services: string;
  createdAt: string;
  status: 'pending' | 'reviewed' | 'approved' | 'rejected';
}

interface User {
  id: number;
  username: string;
  email: string;
  createdAt: string;
  role: string;
}

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  createdAt: string;
}

interface Destination {
  id: number;
  name: string;
  description: string;
  treatments: string[];
  createdAt: string;
}

interface AdminPageProps {
  language: Language;
}

const AdminPage: React.FC<AdminPageProps> = ({ language }) => {
  const t = getTranslation(language);
  const navigate = useNavigate();
  
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);
  const [partnerApplications, setPartnerApplications] = useState<PartnerApplication[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('contact');
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [showAddDestinationModal, setShowAddDestinationModal] = useState(false);
  const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'user' });
  const [newService, setNewService] = useState({ title: '', description: '', icon: '' });
  const [newDestination, setNewDestination] = useState({ name: '', description: '', treatments: '' });
  
  // 获取认证头
  const getAuthHeaders = useCallback(() => {
    const token = localStorage.getItem('adminToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }, []);

  // 获取用户信息
  const fetchUserInfo = useCallback(async () => {
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        navigate('/login');
        return;
      }
      
      const response = await axios.get('/api/auth/me', {
        headers: getAuthHeaders()
      });
      setUser(response.data.user);
    } catch (err) {
      console.error('Error fetching user info:', err);
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      navigate('/login');
    }
  }, [getAuthHeaders, navigate]);

  // 登出
  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout', {}, {
        headers: getAuthHeaders()
      });
    } catch (err) {
      console.error('Error during logout:', err);
    } finally {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      navigate('/login');
    }
  };

  // 获取联系表单提交数据
  const fetchContactSubmissions = useCallback(async () => {
    try {
      const response = await axios.get('/api/forms/admin/contact-submissions', {
        headers: getAuthHeaders()
      });
      setContactSubmissions(response.data.data);
    } catch (err) {
      console.error('Error fetching contact submissions:', err);
      setError('Failed to fetch contact submissions');
    }
  }, [getAuthHeaders]);
  
  // 获取合作伙伴申请数据
  const fetchPartnerApplications = useCallback(async () => {
    try {
      const response = await axios.get('/api/forms/admin/partner-applications', {
        headers: getAuthHeaders()
      });
      setPartnerApplications(response.data.data);
    } catch (err) {
      console.error('Error fetching partner applications:', err);
      setError('Failed to fetch partner applications');
    }
  }, [getAuthHeaders]);
  
  // 更新联系表单状态
  const updateContactStatus = useCallback(async (id: number, status: 'pending' | 'processed') => {
    try {
      await axios.put(`/api/forms/admin/contact-submissions/${id}/status`, { status }, {
        headers: getAuthHeaders()
      });
      fetchContactSubmissions();
    } catch (err) {
      console.error('Error updating contact status:', err);
      setError('Failed to update contact status');
    }
  }, [getAuthHeaders, fetchContactSubmissions]);
  
  // 更新合作伙伴申请状态
  const updateApplicationStatus = useCallback(async (id: number, status: 'pending' | 'reviewed' | 'approved' | 'rejected') => {
    try {
      await axios.put(`/api/forms/admin/partner-applications/${id}/status`, { status }, {
        headers: getAuthHeaders()
      });
      fetchPartnerApplications();
    } catch (err) {
      console.error('Error updating application status:', err);
      setError('Failed to update application status');
    }
  }, [getAuthHeaders, fetchPartnerApplications]);
  
  // 删除联系表单提交
  const deleteContactSubmission = useCallback(async (id: number) => {
    if (window.confirm(t.admin_panel.confirm_delete_submission)) {
      try {
        await axios.delete(`/api/forms/admin/contact-submissions/${id}`, {
          headers: getAuthHeaders()
        });
        fetchContactSubmissions();
      } catch (err) {
        console.error('Error deleting contact submission:', err);
        setError(t.admin_panel.error_delete_submission);
      }
    }
  }, [getAuthHeaders, fetchContactSubmissions]);
  
  // 删除合作伙伴申请
  const deletePartnerApplication = useCallback(async (id: number) => {
    if (window.confirm(t.admin_panel.confirm_delete_application)) {
      try {
        await axios.delete(`/api/forms/admin/partner-applications/${id}`, {
          headers: getAuthHeaders()
        });
        fetchPartnerApplications();
      } catch (err) {
        console.error('Error deleting partner application:', err);
        setError(t.admin_panel.error_delete_application);
      }
    }
  }, [getAuthHeaders, fetchPartnerApplications]);

  // 用户管理功能
  const fetchUsers = useCallback(async () => {
    try {
      // 模拟用户数据
      const mockUsers = [
        {
          id: 1,
          username: 'admin',
          email: 'admin@example.com',
          createdAt: new Date().toISOString(),
          role: 'admin'
        },
        {
          id: 2,
          username: 'user1',
          email: 'user1@example.com',
          createdAt: new Date().toISOString(),
          role: 'user'
        }
      ];
      setUsers(mockUsers);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(t.admin_panel.error_fetch_users);
    }
  }, [t.admin_panel.error_fetch_users]);

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 模拟添加用户
      const newUserId = users.length + 1;
      const userToAdd = {
        ...newUser,
        id: newUserId,
        createdAt: new Date().toISOString()
      };
      setUsers([...users, userToAdd as User]);
      setShowAddUserModal(false);
      setNewUser({ username: '', email: '', password: '', role: 'user' });
    } catch (err) {
      console.error('Error adding user:', err);
      setError(t.admin_panel.error_add_user);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (window.confirm(t.admin_panel.confirm_delete_user)) {
      try {
        // 模拟删除用户
        setUsers(users.filter(user => user.id !== userId));
      } catch (err) {
        console.error('Error deleting user:', err);
        setError(t.admin_panel.error_delete_user);
      }
    }
  };

  // 内容管理功能
  const fetchServices = useCallback(async () => {
    try {
      // 模拟服务数据
      const mockServices = [
        {
          id: 1,
          title: 'Medical Consultation',
          description: 'Professional medical consultation and treatment planning',
          icon: '🏥',
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: 'Travel Arrangements',
          description: 'Flight booking, visa assistance, and airport transfers',
          icon: '✈️',
          createdAt: new Date().toISOString()
        },
        {
          id: 3,
          title: 'Accommodation',
          description: 'Comfortable accommodation near medical facilities',
          icon: '🏨',
          createdAt: new Date().toISOString()
        }
      ];
      setServices(mockServices);
    } catch (err) {
      console.error('Error fetching services:', err);
      setError(t.admin_panel.error_fetch_services);
    }
  }, [t.admin_panel.error_fetch_services]);

  const fetchDestinations = useCallback(async () => {
    try {
      // 模拟目的地数据
      const mockDestinations = [
        {
          id: 1,
          name: 'Beijing',
          description: 'World-class healthcare facilities with advanced medical technology',
          treatments: ['Traditional Chinese Medicine', 'Cardiology', 'Neurology'],
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          name: 'Shanghai',
          description: 'Combining medical excellence with international standards',
          treatments: ['Cosmetic surgery', 'Dental treatments', 'Oncology'],
          createdAt: new Date().toISOString()
        },
        {
          id: 3,
          name: 'Guangzhou',
          description: 'Advanced medical technology and expertise in cosmetic procedures',
          treatments: ['Cosmetic surgery', 'Dermatology', 'Plastic surgery'],
          createdAt: new Date().toISOString()
        },
        {
          id: 4,
          name: 'Shenzhen',
          description: 'Cutting-edge medical treatments and research facilities',
          treatments: ['Oncology', 'Cardiology', 'Orthopedics'],
          createdAt: new Date().toISOString()
        },
        {
          id: 5,
          name: 'Chengdu',
          description: 'Premium medical care and wellness programs with traditional Chinese medicine',
          treatments: ['Traditional Chinese Medicine', 'Rehabilitation', 'Wellness programs'],
          createdAt: new Date().toISOString()
        },
        {
          id: 6,
          name: 'Hangzhou',
          description: 'High-quality healthcare at affordable prices in beautiful scenery',
          treatments: ['Cardiology', 'Dental treatments', 'Ophthalmology'],
          createdAt: new Date().toISOString()
        }
      ];
      setDestinations(mockDestinations);
    } catch (err) {
      console.error('Error fetching destinations:', err);
      setError(t.admin_panel.error_fetch_destinations);
    }
  }, [t.admin_panel.error_fetch_destinations]);

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 模拟添加服务
      const newServiceId = services.length + 1;
      const serviceToAdd = {
        ...newService,
        id: newServiceId,
        createdAt: new Date().toISOString()
      };
      setServices([...services, serviceToAdd as Service]);
      setShowAddServiceModal(false);
      setNewService({ title: '', description: '', icon: '' });
    } catch (err) {
      console.error('Error adding service:', err);
      setError(t.admin_panel.error_add_service);
    }
  };

  const handleDeleteService = async (serviceId: number) => {
    if (window.confirm(t.admin_panel.confirm_delete_service)) {
      try {
        // 模拟删除服务
        setServices(services.filter(service => service.id !== serviceId));
      } catch (err) {
        console.error('Error deleting service:', err);
        setError(t.admin_panel.error_delete_service);
      }
    }
  };

  const handleAddDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 模拟添加目的地
      const newDestinationId = destinations.length + 1;
      const destinationToAdd = {
        ...newDestination,
        id: newDestinationId,
        treatments: newDestination.treatments.split(',').map(t => t.trim()),
        createdAt: new Date().toISOString()
      };
      setDestinations([...destinations, destinationToAdd as Destination]);
      setShowAddDestinationModal(false);
      setNewDestination({ name: '', description: '', treatments: '' });
    } catch (err) {
      console.error('Error adding destination:', err);
      setError(t.admin_panel.error_add_destination);
    }
  };

  const handleDeleteDestination = async (destinationId: number) => {
    if (window.confirm(t.admin_panel.confirm_delete_destination)) {
      try {
        // 模拟删除目的地
        setDestinations(destinations.filter(destination => destination.id !== destinationId));
      } catch (err) {
        console.error('Error deleting destination:', err);
        setError(t.admin_panel.error_delete_destination);
      }
    }
  };
  
  // 初始化数据获取
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        await fetchUserInfo();
        await Promise.all([
          fetchContactSubmissions().catch(err => console.error('Error fetching contact submissions:', err)),
          fetchPartnerApplications().catch(err => console.error('Error fetching partner applications:', err)),
          fetchUsers().catch(err => console.error('Error fetching users:', err)),
          fetchServices().catch(err => console.error('Error fetching services:', err)),
          fetchDestinations().catch(err => console.error('Error fetching destinations:', err))
        ]);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [fetchUserInfo, fetchContactSubmissions, fetchPartnerApplications, fetchUsers, fetchServices, fetchDestinations]);
  
  // 格式化日期
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h1>{t.admin_panel.title}</h1>
              <p>{t.admin_panel.description}</p>
            </div>
            {user && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: '#666' }}>Welcome, {user.username}</span>
                <button
                  onClick={handleLogout}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = '#5a6268';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = '#6c757d';
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Admin Content */}
      <section className="work-with-us">
        <div className="container">
          {/* Error Message */}
          {error && (
            <div style={{ 
              padding: '1rem', 
              backgroundColor: '#f8d7da', 
              color: '#721c24', 
              borderRadius: '8px', 
              marginBottom: '2rem'
            }}>
              {error}
            </div>
          )}
          
          {/* Loading State */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p>{t.admin_panel.loading_data}</p>
            </div>
          ) : (
            <>
              {/* Tabs */}
              <div style={{ 
                display: 'flex', 
                marginBottom: '2rem',
                borderBottom: '1px solid #ddd',
                overflowX: 'auto'
              }}>
                <button
                  onClick={() => setActiveTab('contact')}
                  style={{
                    padding: '1rem 2rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    borderBottom: activeTab === 'contact' ? '2px solid #007bff' : 'none',
                    color: activeTab === 'contact' ? '#007bff' : '#666'
                  }}
                >
                  {t.admin_panel.contact_submissions} ({contactSubmissions.length})
                </button>
                <button
                  onClick={() => setActiveTab('partner')}
                  style={{
                    padding: '1rem 2rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    borderBottom: activeTab === 'partner' ? '2px solid #007bff' : 'none',
                    color: activeTab === 'partner' ? '#007bff' : '#666'
                  }}
                >
                  {t.admin_panel.partner_applications} ({partnerApplications.length})
                </button>
                <button
                  onClick={() => setActiveTab('users')}
                  style={{
                    padding: '1rem 2rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    borderBottom: activeTab === 'users' ? '2px solid #007bff' : 'none',
                    color: activeTab === 'users' ? '#007bff' : '#666'
                  }}
                >
                  {t.admin_panel.users} ({users.length})
                </button>
                <button
                  onClick={() => setActiveTab('services')}
                  style={{
                    padding: '1rem 2rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    borderBottom: activeTab === 'services' ? '2px solid #007bff' : 'none',
                    color: activeTab === 'services' ? '#007bff' : '#666'
                  }}
                >
                  {t.admin_panel.services} ({services.length})
                </button>
                <button
                  onClick={() => setActiveTab('destinations')}
                  style={{
                    padding: '1rem 2rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    borderBottom: activeTab === 'destinations' ? '2px solid #007bff' : 'none',
                    color: activeTab === 'destinations' ? '#007bff' : '#666'
                  }}
                >
                  {t.admin_panel.destinations} ({destinations.length})
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  style={{
                    padding: '1rem 2rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    borderBottom: activeTab === 'settings' ? '2px solid #007bff' : 'none',
                    color: activeTab === 'settings' ? '#007bff' : '#666'
                  }}
                >
                  {t.admin_panel.settings}
                </button>
                <button
                  onClick={() => setActiveTab('statistics')}
                  style={{
                    padding: '1rem 2rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    borderBottom: activeTab === 'statistics' ? '2px solid #007bff' : 'none',
                    color: activeTab === 'statistics' ? '#007bff' : '#666'
                  }}
                >
                  {t.admin_panel.statistics}
                </button>
              </div>
              
              {/* Contact Submissions Tab */}
              {activeTab === 'contact' && (
                <div>
                  <h2>{t.admin_panel.contact_submissions}</h2>
                  {contactSubmissions.length === 0 ? (
                    <p>{t.admin_panel.no_submissions}</p>
                  ) : (
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '1rem',
                      marginTop: '1rem'
                    }}>
                    {contactSubmissions.map((submission) => (
  <div 
    key={submission.id} 
    style={{ 
      padding: '1.5rem', 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      backgroundColor: submission.status === 'processed' ? '#f8fff8' : '#f9f9f9',
      borderLeft: submission.status === 'processed' ? '4px solid #28a745' : '4px solid #6c757d',
      marginBottom: '1rem',
      transition: 'all 0.3s ease'
    }}
  >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div>
                              <h3>{submission.subject}</h3>
                              <p style={{ color: '#666' }}>From: {submission.name} ({submission.email})</p>
                              <p style={{ color: '#999', fontSize: '0.9rem' }}>{formatDate(submission.createdAt)}</p>
                            </div>
                            <div>
                              <select
                                value={submission.status}
                                onChange={(e) => updateContactStatus(submission.id, e.target.value as 'pending' | 'processed')}
                                style={{ 
                                  padding: '0.5rem', 
                                  borderRadius: '4px',
                                  border: '1px solid #ddd'
                                }}
                              >
                                <option value="pending">{t.admin_panel.status_pending}</option>
                                <option value="processed">{t.admin_panel.status_processed}</option>
                              </select>
                            </div>
                          </div>
                          <p>{submission.message}</p>
                          <div style={{ marginTop: '1rem', textAlign: 'right' }}>
                            <button
                              onClick={() => deleteContactSubmission(submission.id)}
                              style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                              }}
                            >
                              {t.admin_panel.delete}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              
              {/* Partner Applications Tab */}
              {activeTab === 'partner' && (
                <div>
                  <h2>{t.admin_panel.partner_applications}</h2>
                  {partnerApplications.length === 0 ? (
                    <p>{t.admin_panel.no_applications}</p>
                  ) : (
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '1rem',
                      marginTop: '1rem'
                    }}>
                      {partnerApplications.map(application => (
                        <div key={application.id} style={{ 
                          padding: '1.5rem', 
                          border: '1px solid #ddd', 
                          borderRadius: '8px',
                          backgroundColor: application.status === 'approved' ? '#f8fff8' : 
                                          application.status === 'rejected' ? '#fff8f8' : 
                                          application.status === 'reviewed' ? '#f8f9ff' : '#f9f9f9',
                          borderLeft: application.status === 'approved' ? '4px solid #28a745' : 
                                      application.status === 'rejected' ? '4px solid #dc3545' : 
                                      application.status === 'reviewed' ? '4px solid #17a2b8' : '4px solid #6c757d',
                          marginBottom: '1rem',
                          transition: 'all 0.3s ease'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div>
                              <h3>{application.facilityName}</h3>
                              <p style={{ color: '#666' }}>Contact: {application.contactPerson} ({application.email})</p>
                              <p style={{ color: '#666' }}>Phone: {application.phone}</p>
                              <p style={{ color: '#666' }}>Country: {application.country}</p>
                              <p style={{ color: '#999', fontSize: '0.9rem' }}>{formatDate(application.createdAt)}</p>
                            </div>
                            <div>
                              <select
                                value={application.status}
                                onChange={(e) => updateApplicationStatus(
                                  application.id, 
                                  e.target.value as 'pending' | 'reviewed' | 'approved' | 'rejected'
                                )}
                                style={{ 
                                  padding: '0.5rem', 
                                  borderRadius: '4px',
                                  border: '1px solid #ddd'
                                }}
                              >
                                <option value="pending">{t.admin_panel.status_pending}</option>
                                <option value="reviewed">{t.admin_panel.status_reviewed}</option>
                                <option value="approved">{t.admin_panel.status_approved}</option>
                                <option value="rejected">{t.admin_panel.status_rejected}</option>
                              </select>
                            </div>
                          </div>
                          <div style={{ marginBottom: '1rem' }}>
                            <h4>{t.admin_panel.services_offered}:</h4>
                            <p>{application.services}</p>
                          </div>
                          <div style={{ marginTop: '1rem', textAlign: 'right' }}>
                            <button
                              onClick={() => deletePartnerApplication(application.id)}
                              style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                              }}
                            >
                              {t.admin_panel.delete}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Users Tab */}
              {activeTab === 'users' && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2>{t.admin_panel.user_management}</h2>
                    <button
                      onClick={() => setShowAddUserModal(true)}
                      style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = '#218838';
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = '#28a745';
                      }}
                    >
                      {t.admin_panel.add_user}
                    </button>
                  </div>
                  
                  {users.length === 0 ? (
                    <p>{t.admin_panel.no_users_found}</p>
                  ) : (
                    <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
                      <table style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                      }}>
                        <thead style={{ backgroundColor: '#f8f9fa' }}>
                          <tr>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>ID</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.username}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.email}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.role}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.created_at}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.actions}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.map(user => (
                            <tr key={user.id} style={{
                              borderBottom: '1px solid #dee2e6'
                            }} onMouseEnter={(e) => {
                              (e.target as HTMLTableRowElement).style.backgroundColor = '#f8f9fa';
                            }} onMouseLeave={(e) => {
                              (e.target as HTMLTableRowElement).style.backgroundColor = '';
                            }}>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{user.id}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{user.username}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{user.email}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{user.role}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{formatDate(user.createdAt)}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                                <button
                                    onClick={() => handleDeleteUser(user.id)}
                                    style={{
                                      padding: '0.375rem 0.75rem',
                                      backgroundColor: '#dc3545',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '4px',
                                      cursor: 'pointer',
                                      fontSize: '0.875rem'
                                    }}
                                    onMouseEnter={(e) => {
                                      (e.target as HTMLButtonElement).style.backgroundColor = '#c82333';
                                    }}
                                    onMouseLeave={(e) => {
                                      (e.target as HTMLButtonElement).style.backgroundColor = '#dc3545';
                                    }}
                                  >
                                    {t.admin_panel.delete}
                                  </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Services Tab */}
              {activeTab === 'services' && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2>{t.admin_panel.service_management}</h2>
                    <button
                      onClick={() => setShowAddServiceModal(true)}
                      style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = '#218838';
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = '#28a745';
                      }}
                    >
                      {t.admin_panel.add_service}
                    </button>
                  </div>
                  
                  {services.length === 0 ? (
                    <p>{t.admin_panel.no_services_found}</p>
                  ) : (
                    <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
                      <table style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                      }}>
                        <thead style={{ backgroundColor: '#f8f9fa' }}>
                          <tr>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>ID</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.icon}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.title}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.description}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.created_at}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.actions}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {services.map(service => (
                            <tr key={service.id} style={{
                              borderBottom: '1px solid #dee2e6'
                            }} onMouseEnter={(e) => {
                              (e.target as HTMLTableRowElement).style.backgroundColor = '#f8f9fa';
                            }} onMouseLeave={(e) => {
                              (e.target as HTMLTableRowElement).style.backgroundColor = '';
                            }}>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{service.id}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6', fontSize: '1.5rem' }}>{service.icon}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{service.title}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{service.description}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{formatDate(service.createdAt)}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                                <button
                                    onClick={() => handleDeleteService(service.id)}
                                    style={{
                                      padding: '0.375rem 0.75rem',
                                      backgroundColor: '#dc3545',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '4px',
                                      cursor: 'pointer',
                                      fontSize: '0.875rem'
                                    }}
                                    onMouseEnter={(e) => {
                                      (e.target as HTMLButtonElement).style.backgroundColor = '#c82333';
                                    }}
                                    onMouseLeave={(e) => {
                                      (e.target as HTMLButtonElement).style.backgroundColor = '#dc3545';
                                    }}
                                  >
                                    {t.admin_panel.delete}
                                  </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Destinations Tab */}
              {activeTab === 'destinations' && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2>{t.admin_panel.destination_management}</h2>
                    <button
                      onClick={() => setShowAddDestinationModal(true)}
                      style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = '#218838';
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLButtonElement).style.backgroundColor = '#28a745';
                      }}
                    >
                      {t.admin_panel.add_destination}
                    </button>
                  </div>
                  
                  {destinations.length === 0 ? (
                    <p>{t.admin_panel.no_destinations_found}</p>
                  ) : (
                    <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
                      <table style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                      }}>
                        <thead style={{ backgroundColor: '#f8f9fa' }}>
                          <tr>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>ID</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.name}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.description}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.treatments}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.created_at}</th>
                            <th style={{ 
                              padding: '1rem', 
                              textAlign: 'left', 
                              borderBottom: '2px solid #dee2e6',
                              fontWeight: '600'
                            }}>{t.admin_panel.actions}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {destinations.map(destination => (
                            <tr key={destination.id} style={{
                              borderBottom: '1px solid #dee2e6'
                            }} onMouseEnter={(e) => {
                              (e.target as HTMLTableRowElement).style.backgroundColor = '#f8f9fa';
                            }} onMouseLeave={(e) => {
                              (e.target as HTMLTableRowElement).style.backgroundColor = '';
                            }}>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{destination.id}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{destination.name}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{destination.description}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                                <ul style={{ margin: 0, paddingLeft: '1rem' }}>
                                  {destination.treatments.map((treatment, index) => (
                                    <li key={index}>{treatment}</li>
                                  ))}
                                </ul>
                              </td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{formatDate(destination.createdAt)}</td>
                              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                                <button
                                    onClick={() => handleDeleteDestination(destination.id)}
                                    style={{
                                      padding: '0.375rem 0.75rem',
                                      backgroundColor: '#dc3545',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '4px',
                                      cursor: 'pointer',
                                      fontSize: '0.875rem'
                                    }}
                                    onMouseEnter={(e) => {
                                      (e.target as HTMLButtonElement).style.backgroundColor = '#c82333';
                                    }}
                                    onMouseLeave={(e) => {
                                      (e.target as HTMLButtonElement).style.backgroundColor = '#dc3545';
                                    }}
                                  >
                                    {t.admin_panel.delete}
                                  </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div>
                  <h2>{t.admin_panel.system_settings}</h2>
                  <div style={{ marginTop: '2rem' }}>
                    <div style={{ 
                      padding: '1.5rem', 
                      border: '1px solid #ddd', 
                      borderRadius: '8px',
                      backgroundColor: '#f9f9f9',
                      marginBottom: '1.5rem'
                    }}>
                      <h3>{t.admin_panel.general_settings}</h3>
                      <div style={{ marginTop: '1rem' }}>
                        <div style={{ marginBottom: '1rem' }}>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                            {t.admin_panel.site_title}
                          </label>
                          <input
                            type="text"
                            defaultValue="MED GLOBLE"
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              borderRadius: '4px',
                              border: '1px solid #ddd'
                            }}
                          />
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                            {t.admin_panel.site_description}
                          </label>
                          <textarea
                            defaultValue="Your gateway to quality healthcare in China"
                            rows={3}
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              borderRadius: '4px',
                              border: '1px solid #ddd'
                            }}
                          />
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                            {t.admin_panel.default_language}
                          </label>
                          <select
                            defaultValue="en"
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              borderRadius: '4px',
                              border: '1px solid #ddd'
                            }}
                          >
                            <option value="en">English</option>
                            <option value="zh">中文 (Chinese)</option>
                            <option value="ko">한국어 (Korean)</option>
                          </select>
                        </div>
                        <button
                          style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                          onMouseEnter={(e) => {
                            (e.target as HTMLButtonElement).style.backgroundColor = '#0069d9';
                          }}
                          onMouseLeave={(e) => {
                            (e.target as HTMLButtonElement).style.backgroundColor = '#007bff';
                          }}
                        >
                          {t.admin_panel.save_settings}
                        </button>
                      </div>
                    </div>
                    
                    <div style={{ 
                      padding: '1.5rem', 
                      border: '1px solid #ddd', 
                      borderRadius: '8px',
                      backgroundColor: '#f9f9f9'
                    }}>
                      <h3>{t.admin_panel.admin_settings}</h3>
                      <div style={{ marginTop: '1rem' }}>
                        <div style={{ marginBottom: '1rem' }}>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                            {t.admin_panel.change_admin_password}
                          </label>
                          <input
                            type="password"
                            placeholder="Enter new password"
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              borderRadius: '4px',
                              border: '1px solid #ddd'
                            }}
                          />
                        </div>
                        <button
                          style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                          onMouseEnter={(e) => {
                            (e.target as HTMLButtonElement).style.backgroundColor = '#0069d9';
                          }}
                          onMouseLeave={(e) => {
                            (e.target as HTMLButtonElement).style.backgroundColor = '#007bff';
                          }}
                        >
                          {t.admin_panel.update_password}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Statistics Tab */}
              {activeTab === 'statistics' && (
                <div>
                  <h2>{t.admin_panel.system_statistics}</h2>
                  <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    <div style={{ 
                      padding: '1.5rem', 
                      border: '1px solid #ddd', 
                      borderRadius: '8px',
                      backgroundColor: '#f9f9f9',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📧</div>
                      <h3>{t.admin_panel.contact_submissions}</h3>
                      <p style={{ fontSize: '2rem', fontWeight: '600', color: '#007bff' }}>{contactSubmissions.length}</p>
                    </div>
                    <div style={{ 
                      padding: '1.5rem', 
                      border: '1px solid #ddd', 
                      borderRadius: '8px',
                      backgroundColor: '#f9f9f9',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤝</div>
                      <h3>{t.admin_panel.partner_applications}</h3>
                      <p style={{ fontSize: '2rem', fontWeight: '600', color: '#28a745' }}>{partnerApplications.length}</p>
                    </div>
                    <div style={{ 
                      padding: '1.5rem', 
                      border: '1px solid #ddd', 
                      borderRadius: '8px',
                      backgroundColor: '#f9f9f9',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</div>
                      <h3>{t.admin_panel.users}</h3>
                      <p style={{ fontSize: '2rem', fontWeight: '600', color: '#ffc107' }}>{users.length}</p>
                    </div>
                    <div style={{ 
                      padding: '1.5rem', 
                      border: '1px solid #ddd', 
                      borderRadius: '8px',
                      backgroundColor: '#f9f9f9',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏥</div>
                      <h3>{t.admin_panel.services}</h3>
                      <p style={{ fontSize: '2rem', fontWeight: '600', color: '#17a2b8' }}>{services.length}</p>
                    </div>
                    <div style={{ 
                      padding: '1.5rem', 
                      border: '1px solid #ddd', 
                      borderRadius: '8px',
                      backgroundColor: '#f9f9f9',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌍</div>
                      <h3>{t.admin_panel.destinations}</h3>
                      <p style={{ fontSize: '2rem', fontWeight: '600', color: '#dc3545' }}>{destinations.length}</p>
                    </div>
                  </div>
                  
                  <div style={{ marginTop: '2rem' }}>
                    <h3>{t.admin_panel.recent_activity}</h3>
                    <div style={{ 
                      padding: '1.5rem', 
                      border: '1px solid #ddd', 
                      borderRadius: '8px',
                      backgroundColor: '#f9f9f9',
                      marginTop: '1rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #eee' }}>
                        <div>
                          <p><strong>{t.admin_panel.contact_form_submission}</strong></p>
                          <p style={{ color: '#666' }}>{t.admin_panel.from} John Doe</p>
                        </div>
                        <div style={{ color: '#999' }}>{t.admin_panel.today}</div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #eee' }}>
                        <div>
                          <p><strong>{t.admin_panel.partner_application}</strong></p>
                          <p style={{ color: '#666' }}>{t.admin_panel.from} Medical Center Istanbul</p>
                        </div>
                        <div style={{ color: '#999' }}>{t.admin_panel.yesterday}</div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0' }}>
                        <div>
                          <p><strong>{t.admin_panel.service_added}</strong></p>
                          <p style={{ color: '#666' }}>Medical Consultation</p>
                        </div>
                        <div style={{ color: '#999' }}>{t.admin_panel.two_days_ago}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Add User Modal */}
          {showAddUserModal && (
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000
            }}>
              <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                maxWidth: '500px',
                width: '100%'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3>{t.admin_panel.add_new_user}</h3>
                  <button
                    onClick={() => setShowAddUserModal(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                      color: '#666'
                    }}
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleAddUser}>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.username}
                    </label>
                    <input
                      type="text"
                      value={newUser.username}
                      onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.email}
                    </label>
                    <input
                      type="email"
                      value={newUser.email}
                      onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.password}
                    </label>
                    <input
                      type="password"
                      value={newUser.password}
                      onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.role}
                    </label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                      type="button"
                      onClick={() => setShowAddUserModal(false)}
                      style={{
                        flex: 1,
                        padding: '0.75rem',
                        backgroundColor: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {t.admin_panel.cancel}
                    </button>
                    <button
                      type="submit"
                      style={{
                        flex: 1,
                        padding: '0.75rem',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {t.admin_panel.add_user}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Add Service Modal */}
          {showAddServiceModal && (
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000
            }}>
              <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                maxWidth: '500px',
                width: '100%'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3>{t.admin_panel.add_new_service}</h3>
                  <button
                    onClick={() => setShowAddServiceModal(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                      color: '#666'
                    }}
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleAddService}>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.title}
                    </label>
                    <input
                      type="text"
                      value={newService.title}
                      onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.description}
                    </label>
                    <textarea
                      value={newService.description}
                      onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                      required
                      rows={3}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.icon_emoji}
                    </label>
                    <input
                      type="text"
                      value={newService.icon}
                      onChange={(e) => setNewService({ ...newService, icon: e.target.value })}
                      required
                      placeholder="e.g., 🏥"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                      type="button"
                      onClick={() => setShowAddServiceModal(false)}
                      style={{
                        flex: 1,
                        padding: '0.75rem',
                        backgroundColor: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {t.admin_panel.cancel}
                    </button>
                    <button
                      type="submit"
                      style={{
                        flex: 1,
                        padding: '0.75rem',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {t.admin_panel.add_service}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Add Destination Modal */}
          {showAddDestinationModal && (
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000
            }}>
              <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                maxWidth: '500px',
                width: '100%'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3>{t.admin_panel.add_new_destination}</h3>
                  <button
                    onClick={() => setShowAddDestinationModal(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                      color: '#666'
                    }}
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleAddDestination}>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.name}
                    </label>
                    <input
                      type="text"
                      value={newDestination.name}
                      onChange={(e) => setNewDestination({ ...newDestination, name: e.target.value })}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.description}
                    </label>
                    <textarea
                      value={newDestination.description}
                      onChange={(e) => setNewDestination({ ...newDestination, description: e.target.value })}
                      required
                      rows={3}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                      {t.admin_panel.treatments_comma_separated}
                    </label>
                    <input
                      type="text"
                      value={newDestination.treatments}
                      onChange={(e) => setNewDestination({ ...newDestination, treatments: e.target.value })}
                      required
                      placeholder="e.g., Cosmetic surgery, Dental treatments, Bariatric surgery"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                      type="button"
                      onClick={() => setShowAddDestinationModal(false)}
                      style={{
                        flex: 1,
                        padding: '0.75rem',
                        backgroundColor: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {t.admin_panel.cancel}
                    </button>
                    <button
                      type="submit"
                      style={{
                        flex: 1,
                        padding: '0.75rem',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {t.admin_panel.add_destination}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminPage;