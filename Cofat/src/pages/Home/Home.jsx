import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCarBattery,
  faCableCar,
  faRobot,
  faCertificate,
  faRocket,
  faFileContract,
  faCheckCircle,
  faAward,
  faCogs,
  faBolt,
  faCar,
  faShieldAlt,
  faTachometerAlt,
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Home.css';

const Home = () => {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();

  // Get current translations
  const t = translations[language] || translations['en'];

  const features = [
    {
      icon: faCableCar,
      title: t.wiring,
      desc: t.wiringDesc
    },
    {
      icon: faCarBattery,
      title: t.electromechanical,
      desc: t.electromechanicalDesc
    },
    {
      icon: faRobot,
      title: t.automated,
      desc: t.automatedDesc
    }
  ];

  const stats = [
    { number: '25+', label: t.countries },
    { number: '150+', label: t.models },
    { number: '500K+', label: language === 'en' ? 'Harnesses/Year' : 'Faisceaux/an' },
    { number: '500+', label: t.employees }
  ];

  const applications = [
    language === 'en' 
      ? ['Passenger Vehicles', 'Commercial Vehicles', 'Electric Vehicles', 'Industrial Vehicles', 'Safety Systems', 'Embedded Electronics']
      : ['Véhicules particuliers', 'Véhicules commerciaux', 'Véhicules électriques', 'Véhicules industriels', 'Systèmes de sécurité', 'Électronique embarquée']
  ];

  const certifications = [
    'IATF 16949:2016 Certified',
    'ISO 9001:2015 Certified',
    'ISO 14001 Environmental Management',
    'VDA 6.3 Process Audits',
    'ISO 45001 Health & Safety'
  ];

  return (
    <div className={`cofat-home-page ${theme === 'light' ? 'home-light' : 'home-dark'}`}>
      {/* Hero Section */}
      <section className="cofat-hero-section" aria-label="Main banner">
        <div className="cofat-hero-container">
          <div className="cofat-hero-content">
            <div className="cofat-hero-badge">
              <FontAwesomeIcon icon={faCableCar} aria-hidden="true" />
              {t.welcome}
            </div>
            <h1 className="cofat-hero-title">
              {language === 'en' ? 'Automotive Cables &' : 'Câbles &'} <span className="cofat-hero-highlight">{language === 'en' ? 'Wiring Harnesses' : 'Faisceaux'}</span>
            </h1>
            <p className="cofat-hero-description">
              {t.tagline}
            </p>

            <div className="cofat-hero-welcome">
              <div className="cofat-welcome-avatar">
                <FontAwesomeIcon icon={faCar} aria-hidden="true" />
              </div>
              <div className="cofat-welcome-info">
                <h3>{language === 'en' ? 'Custom Solutions' : 'Solutions sur mesure'}</h3>
                <p>{language === 'en' ? 'For automotive manufacturers and OEMs' : 'Pour constructeurs et équipementiers automobiles'}</p>
              </div>
            </div>

            <div className="cofat-hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="cofat-stat-item">
                  <div className="cofat-stat-number">{stat.number}</div>
                  <div className="cofat-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="cofat-hero-cta-buttons">
              <Link to="/contact" className="btn btn-primary" aria-label={t.partner}>
                <FontAwesomeIcon icon={faRocket} aria-hidden="true" />
                {t.partner}
              </Link>
              <Link to="/about" className="btn btn-secondary" aria-label={t.learnMore}>
                <FontAwesomeIcon icon={faCogs} aria-hidden="true" />
                {t.learnMore}
              </Link>
            </div>
          </div>

          <div className="cofat-hero-visual">
            <div className="cofat-visual-container">
              <div className="cofat-floating-card cofat-card-1" aria-label={language === 'en' ? 'IATF Certified' : 'Certifié IATF'}>
                <FontAwesomeIcon icon={faCertificate} aria-hidden="true" />
                <span>{language === 'en' ? 'IATF Certified' : 'Certifié IATF'}</span>
              </div>
              <div className="cofat-floating-card cofat-card-2" aria-label={language === 'en' ? 'High Voltage' : 'Haute Tension'}>
                <FontAwesomeIcon icon={faBolt} aria-hidden="true" />
                <span>{language === 'en' ? 'High Voltage' : 'Haute Tension'}</span>
              </div>
              <div className="cofat-floating-card cofat-card-3" aria-label={language === 'en' ? 'All Vehicles' : 'Tous Véhicules'}>
                <FontAwesomeIcon icon={faCar} aria-hidden="true" />
                <span>{language === 'en' ? 'All Vehicles' : 'Tous Véhicules'}</span>
              </div>
              <div className="cofat-main-visual" aria-hidden="true">
                <FontAwesomeIcon icon={faCableCar} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="cofat-applications-section" aria-label="Automotive applications">
        <Container>
          <div className="cofat-section-header">
            <h2>{t.automotiveApplications}</h2>
            <p>{language === 'en' ? 'Our wiring solutions for all vehicle systems' : 'Nos solutions de câblage pour tous les systèmes véhicules'}</p>
          </div>
          <div className="cofat-applications-grid">
            {applications[0].map((app, index) => (
              <div key={index} className="cofat-application-card" aria-label={app}>
                <div className="cofat-application-icon">
                  <FontAwesomeIcon icon={faCar} aria-hidden="true" />
                </div>
                <h4>{app}</h4>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="cofat-features-section" aria-label="Our expertise">
        <Container>
          <div className="cofat-section-header">
            <h2>{t.ourExpertise}</h2>
            <p>{language === 'en' ? 'Technical expertise and innovation in automotive wiring' : 'Expertise technique et innovation dans le câblage automobile'}</p>
          </div>
          <div className="cofat-features-grid">
            {features.map((feature, index) => (
              <div key={index} className="cofat-feature-card" aria-label={feature.title}>
                <div className="cofat-feature-icon">
                  <FontAwesomeIcon icon={feature.icon} aria-hidden="true" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Quality Section */}
      <section className="cofat-quality-section" aria-label="Quality certifications">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <div className="cofat-section-header">
                <h2>{t.quality}</h2>
                <p>{language === 'en' ? 'Our certifications and quality standards' : 'Nos certifications et standards de qualité'}</p>
              </div>
              <ul className="cofat-certification-list">
                {certifications.map((cert, index) => (
                  <li key={index}>
                    <FontAwesomeIcon icon={faCheckCircle} className="me-2" aria-hidden="true" />
                    {cert}
                  </li>
                ))}
              </ul>
              
              <div className="cofat-quality-metrics">
                <div className="cofat-metric">
                  <FontAwesomeIcon icon={faTachometerAlt} aria-hidden="true" />
                  <div>
                    <h4>99.8%</h4>
                    <p>{t.conformityRate}</p>
                  </div>
                </div>
                <div className="cofat-metric">
                  <FontAwesomeIcon icon={faShieldAlt} aria-hidden="true" />
                  <div>
                    <h4>0 PPM</h4>
                    <p>{t.customerDefects}</p>
                  </div>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className="cofat-certification-visual">
                <div className="cofat-cert-card" aria-label="IATF 16949 Certification">
                  <FontAwesomeIcon icon={faAward} aria-hidden="true" />
                  <h4>IATF 16949</h4>
                  <p>{language === 'en' ? 'Automotive Standard' : 'Standard Automobile'}</p>
                </div>
                <div className="cofat-cert-card" aria-label="ISO 9001 Certification">
                  <FontAwesomeIcon icon={faAward} aria-hidden="true" />
                  <h4>ISO 9001</h4>
                  <p>{language === 'en' ? 'Quality Management' : 'Management Qualité'}</p>
                </div>
                <div className="cofat-main-cert" aria-hidden="true">
                  <FontAwesomeIcon icon={faCertificate} />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cofat-cta-section" aria-label="Call to action">
        <Container>
          <div className="cofat-cta-content">
            <h2>{t.partnerOfIndustry}</h2>
            <p>{t.trustedSupplier}</p>
            <div className="cofat-cta-buttons">
              <Link to="/contact" className="btn btn-primary" aria-label={t.contactSales}>
                <FontAwesomeIcon icon={faRocket} aria-hidden="true" />
                {t.contactSales}
              </Link>
              <Link to="/samples" className="btn btn-secondary" aria-label={t.requestSample}>
                <FontAwesomeIcon icon={faFileContract} aria-hidden="true" />
                {t.requestSample}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;