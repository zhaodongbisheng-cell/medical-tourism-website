import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/global.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import DestinationsPage from './pages/DestinationsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import WorkWithUsPage from './pages/WorkWithUsPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import { Language } from './types/language';

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    return savedLanguage || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <Router>
      <div className="App">
        <Navbar language={language} onLanguageChange={handleLanguageChange} />
        
        <Routes>
          <Route path="/" element={<HomePage language={language} />} />
          <Route path="/services" element={<ServicesPage language={language} />} />
          <Route path="/destinations" element={<DestinationsPage language={language} />} />
          <Route path="/about" element={<AboutPage language={language} />} />
          <Route path="/contact" element={<ContactPage language={language} />} />
          <Route path="/work-with-us" element={<WorkWithUsPage language={language} />} />
          <Route path="/login" element={<LoginPage language={language} />} />
          <Route element={<PrivateRoute />}>
            <Route path="/admin" element={<AdminPage language={language} />} />
          </Route>
        </Routes>
        
        <Footer language={language} />
      </div>
    </Router>
  );
}

export default App;
