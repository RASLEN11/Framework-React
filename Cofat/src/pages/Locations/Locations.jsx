import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faGlobe,
  faIndustry,
  faCertificate,
  faUsers,
  faRobot,
  faCarBattery,
  faMicrochip,
  faTruck,
  faCar,
  faCircleInfo,
  faHandshake,
  faBriefcase,
  faEnvelope,
  faMapMarkerAlt,
  faChevronDown,
  faMap,
  faCheckCircle
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Locations.css';

const Locations = () => {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const statsRef = useRef(null);

  // Get current translations
  const t = translations[language] || translations['en'];

  // Scroll to next section function
  const scrollToNextSection = () => {
    const nextSection = document.querySelector('.cofat-locations-stats');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { 
      number: 6,
      label: t.manufacturingSites,
      icon: faGlobe
    },
    { 
      number: 3,
      label: t.continents,
      icon: faMap
    },
    { 
      number: 12,
      label: t.qualityCertifications,
      icon: faCertificate
    },
    { 
      number: 500,
      label: t.employees,
      icon: faUsers
    }
  ];

  const locations = [
    {
      icon: faIndustry,
      title: language === 'en' ? 'Tunisia 🇹🇳 - Kairouan' : 'Tunisie 🇹🇳 - Kairouan',
      description: language === 'en'
        ? 'Headquarters & Main Production Facility with full-scale wiring harness manufacturing capabilities.'
        : 'Siège social et installation principale de production avec capacités complètes de fabrication de faisceaux de câblage.',
      features: language === 'en'
        ? [
            '15,000 m² manufacturing facility',
            'IATF 16949:2016 certified',
            'Full R&D and testing center'
          ]
        : [
            'Installation de fabrication de 15 000 m²',
            'Certifié IATF 16949:2016',
            'Centre R&D et tests complet'
          ]
    },
    {
      icon: faRobot,
      title: language === 'en' ? 'Tunisia 🇹🇳 - Mateur' : 'Tunisie 🇹🇳 - Mateur',
      description: language === 'en'
        ? 'Automated Wiring Harness Production facility with robotic assembly lines.'
        : 'Installation de production automatisée de faisceaux avec lignes d\'assemblage robotisées.',
      features: language === 'en'
        ? [
            '18 automated Komax lines',
            'Robotic crimping stations',
            'Industry 4.0 integration'
          ]
        : [
            '18 lignes Komax automatisées',
            'Stations de sertissage robotisées',
            'Intégration Industrie 4.0'
          ]
    },
    {
      icon: faCarBattery,
      title: language === 'en' ? 'Tunisia 🇹🇳 - El Fahs' : 'Tunisie 🇹🇳 - El Fahs',
      description: language === 'en'
        ? 'Specialized in electromechanical assemblies and complex component integration.'
        : 'Spécialisé dans les assemblages électromécaniques et l\'intration de composants complexes.',
      features: language === 'en'
        ? [
            'High-voltage systems',
            'EV component assembly',
            'Custom wiring solutions'
          ]
        : [
            'Systèmes haute tension',
            'Assemblage composants VE',
            'Solutions câblage sur mesure'
          ]
    },
    {
      icon: faMicrochip,
      title: language === 'en' ? 'Tunisia 🇹🇳 - Sousse' : 'Tunisie 🇹🇳 - Sousse',
      description: language === 'en'
        ? 'Engineering & R&D Center driving innovation in automotive electrical systems.'
        : 'Centre d\'Ingénierie & R&D propulsant l\'innovation dans les systèmes électriques automobiles.',
      features: language === 'en'
        ? [
            '30-engineer R&D team',
            'Prototyping laboratory',
            'UL-approved testing'
          ]
        : [
            'Équipe R&D de 30 ingénieurs',
            'Laboratoire de prototypage',
            'Tests approuvés UL'
          ]
    },
    {
      icon: faTruck,
      title: language === 'en' ? 'Morocco 🇲🇦 - Tangier' : 'Maroc 🇲🇦 - Tanger',
      description: language === 'en'
        ? 'North Africa Distribution Hub serving regional automotive manufacturers.'
        : 'Plateforme de distribution Afrique du Nord desservant les constructeurs automobiles régionaux.',
      features: language === 'en'
        ? [
            'Just-in-time delivery',
            'Regional logistics hub',
            'Inventory management'
          ]
        : [
            'Livraison just-in-time',
            'Plateforme logistique régionale',
            'Gestion des stocks'
          ]
    },
    {
      icon: faCar,
      title: language === 'en' ? 'Romania 🇷🇴 - Arad' : 'Roumanie 🇷🇴 - Arad',
      description: language === 'en'
        ? 'European Production Facility with just-in-time delivery to EU automakers.'
        : 'Installation de production européenne avec livraison juste-à-temps aux constructeurs UE.',
      features: language === 'en'
        ? [
            'EU standards compliance',
            'Local sourcing support',
            'Quality control center'
          ]
        : [
            'Conformité standards UE',
            'Support sourcing local',
            'Centre contrôle qualité'
          ]
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  };

  // Counter animation
  useEffect(() => {
    const animateCounter = (element, target) => {
      let count = 0;
      const increment = target / 50;
      const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
          element.textContent = target;
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(count);
        }
      }, 20);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counters = entry.target.querySelectorAll('.cofat-locations-counter-number');
          counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            animateCounter(counter, target);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`cofat-locations-page ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      {/* Hero Section */}
      <section className="cofat-locations-hero">
        <Container className="position-relative">
          <motion.div 
            className="cofat-locations-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="cofat-locations-hero-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              <FontAwesomeIcon icon={faGlobe} />
              {language === 'en' ? 'Global Manufacturing Network' : 'Réseau de Fabrication Mondial'}
            </motion.div>
            
            <h1 className="cofat-locations-hero-title">
              {t.globalPresence}
            </h1>
            
            <p className="cofat-locations-hero-subtitle">
              {language === 'en'
                ? 'Manufacturing excellence across continents for global automotive partners'
                : 'Excellence manufacturière à travers les continents pour partenaires automobiles mondiaux'}
            </p>

            <div className="cofat-locations-hero-actions">
              <Link to="/about" className="cofat-locations-btn cofat-locations-btn-outline">
                <FontAwesomeIcon icon={faCircleInfo} className="me-2" />
                {t.about}
              </Link>
              <Link to="/contact" className="cofat-locations-btn cofat-locations-btn-primary">
                <FontAwesomeIcon icon={faHandshake} className="me-2" />
                {t.partner}
              </Link>
            </div>
          </motion.div>
        </Container>
        
        <motion.div 
          className="cofat-locations-hero-scroll"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          onClick={scrollToNextSection}
          role="button"
          aria-label="Scroll to next section"
          tabIndex={0}
          onKeyPress={(e) => e.key === 'Enter' && scrollToNextSection()}
        >
          <FontAwesomeIcon icon={faChevronDown} />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="cofat-locations-stats py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-locations-section-title mb-3" variants={itemVariants}>
              {t.globalImpact}
            </motion.h2>
            
            <motion.p className="cofat-locations-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'Strategic manufacturing footprint across multiple continents'
                : 'Empreinte manufacturière stratégique à travers plusieurs continents'}
            </motion.p>
            
            <motion.div 
              ref={statsRef}
              variants={itemVariants}
            >
              <Row className="g-4">
                {stats.map((stat, index) => (
                  <Col key={index} lg={3} md={6}>
                    <motion.div
                      className="cofat-locations-stat-card"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FontAwesomeIcon icon={stat.icon} className="cofat-locations-stat-icon mb-3" />
                      <h3 className="cofat-locations-stat-number mb-2">
                        <span 
                          className="cofat-locations-counter-number" 
                          data-target={stat.number}
                        >
                          0
                        </span>
                      </h3>
                      <p className="cofat-locations-stat-label">{stat.label}</p>
                    </motion.div>
                  </Col>
                ))}
              </Row>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Map Visualization */}
      <section className="cofat-locations-map-section py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-locations-section-title mb-3" variants={itemVariants}>
              {language === 'en' ? 'Global Manufacturing Network' : 'Réseau de Fabrication Mondial'}
            </motion.h2>
            
            <motion.p className="cofat-locations-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'Strategic locations serving automotive manufacturers worldwide'
                : 'Emplacements stratégiques desservant les constructeurs automobiles mondiaux'}
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="cofat-locations-map-container"
              whileHover={{ scale: 1.02 }}
            >
              <div className="cofat-locations-map-placeholder">
                <div className="cofat-locations-map-content">
                  <FontAwesomeIcon icon={faGlobe} size="3x" className="mb-4" />
                  <h4>{language === 'en' ? 'Interactive Map of Our Global Locations' : 'Carte Interactive de Nos Emplacements Mondiaux'}</h4>
                  <p className="mt-3">
                    {language === 'en' ? 'Click on markers to explore our facilities' : 'Cliquez sur les marqueurs pour explorer nos installations'}
                  </p>
                  <div className="cofat-locations-map-markers">
                    <motion.div 
                      className="cofat-locations-marker cofat-locations-marker-tunisia"
                      whileHover={{ scale: 1.3 }}
                      data-tooltip={language === 'en' ? 'Tunisia - 4 Facilities' : 'Tunisie - 4 Installations'}
                    >
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                    </motion.div>
                    <motion.div 
                      className="cofat-locations-marker cofat-locations-marker-morocco"
                      whileHover={{ scale: 1.3 }}
                      data-tooltip={language === 'en' ? 'Morocco - Tangier Facility' : 'Maroc - Installation Tanger'}
                    >
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                    </motion.div>
                    <motion.div 
                      className="cofat-locations-marker cofat-locations-marker-romania"
                      whileHover={{ scale: 1.3 }}
                      data-tooltip={language === 'en' ? 'Romania - Arad Facility' : 'Roumanie - Installation Arad'}
                    >
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Locations Grid */}
      <section className="cofat-locations-grid-section py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-locations-section-title mb-3" variants={itemVariants}>
              {t.ourManufacturingSites}
            </motion.h2>
            
            <motion.p className="cofat-locations-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'State-of-the-art facilities producing automotive wiring systems'
                : 'Installations de pointe produisant des systèmes de câblage automobile'}
            </motion.p>
            
            <Row className="g-4">
              {locations.map((location, index) => (
                <Col key={index} lg={4} md={6}>
                  <motion.div
                    variants={itemVariants}
                    className="cofat-locations-feature-card"
                    whileHover={{ y: -10, transition: { duration: 0.2 } }}
                  >
                    <div className="cofat-locations-feature-icon">
                      <FontAwesomeIcon icon={location.icon} />
                    </div>
                    <h3>{location.title}</h3>
                    <p className="cofat-locations-feature-description mb-4">{location.description}</p>
                    <ul className="cofat-locations-features">
                      {location.features.map((feature, idx) => (
                        <li key={idx} className="mb-2">
                          <FontAwesomeIcon icon={faCheckCircle} className="cofat-locations-feature-check me-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cofat-locations-cta py-5">
        <Container>
          <div className="cofat-locations-cta-content text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4">{t.globalNetwork}</h2>
              
              <p className="cofat-locations-cta-lead mb-5">
                {language === 'en'
                  ? 'With facilities across 3 continents, we deliver precision wiring solutions to OEMs worldwide with consistent quality standards.'
                  : 'Avec des installations sur 3 continents, nous livrons des solutions de câblage de précision aux équipementiers mondiaux avec des standards qualité constants.'}
              </p>
              
              <div className="cofat-locations-cta-buttons">
                <Link to="/careers" className="cofat-locations-btn cofat-locations-btn-primary">
                  <FontAwesomeIcon icon={faBriefcase} className="me-2" />
                  {t.joinOurTeam}
                </Link>
                
                <Link to="/contact" className="cofat-locations-btn cofat-locations-btn-secondary">
                  <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                  {t.contact}
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Locations;