import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBolt,
  faPlug,
  faProjectDiagram,
  faCar,
  faCertificate,
  faGlobe,
  faList,
  faCogs,
  faCheckCircle,
  faChevronDown,
  faRocket,
  faFileContract,
  faBoxOpen,
  faShieldAlt,
  faMicrochip,
  faCarBattery
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Products.css';

const Products = () => {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const statsRef = useRef(null);

  // Get current translations
  const t = translations[language] || translations['en'];

  // Scroll to next section function
  const scrollToNextSection = () => {
    const nextSection = document.querySelector('.cofat-products-stats');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { 
      number: 150,
      label: t.vehicleModels,
      icon: faCar
    },
    { 
      number: 25,
      label: t.productLines,
      icon: faProjectDiagram
    },
    { 
      number: 12,
      label: t.qualityCertifications,
      icon: faCertificate
    },
    { 
      number: 30,
      label: t.countriesServed,
      icon: faGlobe
    }
  ];

  const categories = [
    {
      icon: faBolt,
      title: language === 'en' ? 'Wiring Harnesses' : 'Faisceaux de Câblage',
      description: language === 'en'
        ? 'Complete vehicle wiring systems with custom configurations for passenger cars, commercial vehicles, and specialty applications.'
        : 'Systèmes de câblage complets avec configurations personnalisées pour voitures particulières, véhicules commerciaux et applications spéciales.'
    },
    {
      icon: faPlug,
      title: language === 'en' ? 'Electrical Connectors' : 'Connecteurs Électriques',
      description: language === 'en'
        ? 'High-performance connectors and terminals designed for reliability in harsh automotive environments.'
        : 'Connecteurs et terminaux haute performance conçus pour la fiabilité dans les environnements automobiles difficiles.'
    },
    {
      icon: faProjectDiagram,
      title: language === 'en' ? 'Power Distribution' : 'Distribution d\'Énergie',
      description: language === 'en'
        ? 'Junction boxes, fuse panels, and power distribution units for modern vehicle electrical architectures.'
        : 'Boîtiers de jonction, panneaux de fusibles et unités de distribution d\'énergie pour architectures électriques véhicules modernes.'
    },
    {
      icon: faCarBattery,
      title: language === 'en' ? 'High Voltage Systems' : 'Systèmes Haute Tension',
      description: language === 'en'
        ? 'Specialized wiring and components for hybrid and electric vehicles with safety-rated designs.'
        : 'Câblage et composants spécialisés pour véhicules hybrides et électriques avec designs certifiés sécurité.'
    },
    {
      icon: faMicrochip,
      title: language === 'en' ? 'Smart Wiring' : 'Câblage Intelligent',
      description: language === 'en'
        ? 'Intelligent wiring systems with integrated diagnostics and communication capabilities.'
        : 'Systèmes de câblage intelligents avec diagnostics intégrés et capacités de communication.'
    },
    {
      icon: faShieldAlt,
      title: language === 'en' ? 'Safety Systems' : 'Systèmes de Sécurité',
      description: language === 'en'
        ? 'Wiring for airbags, ABS, ESP and other critical vehicle safety systems.'
        : 'Câblage pour airbags, ABS, ESP et autres systèmes de sécurité véhicules critiques.'
    }
  ];

  const wiringHarnesses = [
    {
      image: '/images/products/harness-1.jpg',
      title: language === 'en' ? 'Engine Compartment Harness' : 'Faisceau Compartiment Moteur',
      description: language === 'en'
        ? 'High-temperature resistant wiring system for engine bay applications'
        : 'Système de câblage résistant aux hautes températures pour applications compartiment moteur',
      specs: language === 'en'
        ? [
            'Temperature rating: -40°C to 150°C',
            'Oil & chemical resistant',
            'Custom lengths available',
            'IATF 16949 certified'
          ]
        : [
            'Température: -40°C à 150°C',
            'Résistant à l\'huile et produits chimiques',
            'Longueurs personnalisées',
            'Certifié IATF 16949'
          ]
    },
    {
      image: '/images/products/harness-2.jpg',
      title: language === 'en' ? 'Chassis Harness' : 'Faisceau Châssis',
      description: language === 'en'
        ? 'Robust wiring system for vehicle chassis and underbody applications'
        : 'Système de câblage robuste pour châssis et sous-carrosserie',
      specs: language === 'en'
        ? [
            'Abrasion resistant conduit',
            'Waterproof connectors',
            'Vibration tested',
            'Corrosion resistant'
          ]
        : [
            'Conduit résistant à l\'abrasion',
            'Connecteurs étanches',
            'Testé aux vibrations',
            'Résistant à la corrosion'
          ]
    },
    {
      image: '/images/products/harness-3.jpg',
      title: language === 'en' ? 'Interior Harness' : 'Faisceau Intérieur',
      description: language === 'en'
        ? 'Complete wiring system for vehicle interior and dashboard'
        : 'Système de câblage complet pour intérieur et tableau de bord',
      specs: language === 'en'
        ? [
            'Low-emission materials',
            'Modular design',
            'Quick-connect terminals',
            'Flame retardant'
          ]
        : [
            'Matériaux à faibles émissions',
            'Design modulaire',
            'Terminaux à connexion rapide',
            'Ignifuge'
          ]
    },
    {
      image: '/images/products/harness-4.jpg',
      title: language === 'en' ? 'High Voltage Harness' : 'Faisceau Haute Tension',
      description: language === 'en'
        ? 'Specialized wiring for hybrid and electric vehicles'
        : 'Câblage spécialisé pour véhicules hybrides et électriques',
      specs: language === 'en'
        ? [
            '600V+ rated',
            'Orange safety sheathing',
            'EMI shielded',
            'ISO 19642 compliant'
          ]
        : [
            'Tension 600V+',
            'Gaine de sécurité orange',
            'Protection EMI',
            'Conforme ISO 19642'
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
          const counters = entry.target.querySelectorAll('.cofat-products-counter-number');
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
    <div className={`cofat-products-page ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      {/* Hero Section */}
      <section className="cofat-products-hero">
        <Container className="position-relative">
          <motion.div 
            className="cofat-products-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="cofat-products-hero-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              <FontAwesomeIcon icon={faBoxOpen} />
              {t.ourAutomotiveProducts}
            </motion.div>
            
            <h1 className="cofat-products-hero-title">
              {t.precisionAutomotiveWiring}
            </h1>
            
            <p className="cofat-products-hero-subtitle">
              {t.engineeredForReliability}
            </p>

            <div className="cofat-products-hero-actions">
              <Link to="#product-categories" className="cofat-products-btn cofat-products-btn-primary">
                <FontAwesomeIcon icon={faList} className="me-2" />
                {t.viewCategories}
              </Link>
              <Link to="/contact" className="cofat-products-btn cofat-products-btn-secondary">
                <FontAwesomeIcon icon={faCogs} className="me-2" />
                {t.customSolutions}
              </Link>
            </div>
          </motion.div>
        </Container>
        
        <motion.div 
          className="cofat-products-hero-scroll"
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
      <section className="cofat-products-stats py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-products-section-title mb-3" variants={itemVariants}>
              {t.globalProductExcellence}
            </motion.h2>
            
            <motion.p className="cofat-products-section-subtitle mb-5" variants={itemVariants}>
              {t.trustedByManufacturers}
            </motion.p>
            
            <motion.div 
              ref={statsRef}
              variants={itemVariants}
            >
              <Row className="g-4">
                {stats.map((stat, index) => (
                  <Col key={index} lg={3} md={6}>
                    <motion.div
                      className="cofat-products-stat-card"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FontAwesomeIcon icon={stat.icon} className="cofat-products-stat-icon mb-3" />
                      <h3 className="cofat-products-stat-number mb-2">
                        <span 
                          className="cofat-products-counter-number" 
                          data-target={stat.number}
                        >
                          0
                        </span>
                      </h3>
                      <p className="cofat-products-stat-label">{stat.label}</p>
                    </motion.div>
                  </Col>
                ))}
              </Row>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Product Categories */}
      <section id="product-categories" className="cofat-products-categories py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-products-section-title mb-3" variants={itemVariants}>
              {t.productCategories}
            </motion.h2>
            
            <motion.p className="cofat-products-section-subtitle mb-5" variants={itemVariants}>
              {t.comprehensiveWiringSolutions}
            </motion.p>
            
            <Row className="g-4">
              {categories.map((category, index) => (
                <Col key={index} lg={4} md={6}>
                  <motion.div
                    variants={itemVariants}
                    className="cofat-products-category-card"
                    whileHover={{ y: -10, transition: { duration: 0.2 } }}
                  >
                    <div className="cofat-products-category-icon">
                      <FontAwesomeIcon icon={category.icon} />
                    </div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <Link to={`#${category.title.toLowerCase().replace(/\s+/g, '-')}`} className="cofat-products-btn cofat-products-btn-light">
                      {t.exploreProducts}
                    </Link>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Wiring Harnesses Section */}
      <section id="wiring-harnesses" className="cofat-products-featured py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-products-section-title mb-3" variants={itemVariants}>
              {t.wiringHarnessSystems}
            </motion.h2>
            
            <motion.p className="cofat-products-section-subtitle mb-5" variants={itemVariants}>
              {t.completeVehicleWiring}
            </motion.p>
            
            <Row className="g-4">
              {wiringHarnesses.map((product, index) => (
                <Col key={index} lg={3} md={6}>
                  <motion.div
                    variants={itemVariants}
                    className="cofat-products-product-card"
                    whileHover={{ y: -10, transition: { duration: 0.2 } }}
                  >
                    <div className="cofat-products-product-image">
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="img-fluid"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'%3e%3crect width='400' height='250' fill='%23f0f0f0'/%3e%3ctext x='200' y='125' text-anchor='middle' dy='.3em' font-family='Arial' fill='%23999'%3e" + encodeURIComponent(product.title) + "%3c/text%3e%3c/svg%3e";
                        }}
                      />
                    </div>
                    <div className="cofat-products-product-body">
                      <h3>{product.title}</h3>
                      <p className="cofat-products-product-description">{product.description}</p>
                      <ul className="cofat-products-product-specs">
                        {product.specs.map((spec, specIndex) => (
                          <li key={specIndex}>
                            <FontAwesomeIcon icon={faCheckCircle} className="cofat-products-spec-check me-2" />
                            {spec}
                          </li>
                        ))}
                      </ul>
                      <Link to="/contact" className="cofat-products-btn cofat-products-btn-primary w-100 mt-3">
                        {t.requestDetails}
                      </Link>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cofat-products-cta py-5">
        <Container>
          <div className="cofat-products-cta-content text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4">{t.customWiringSolutions}</h2>
              
              <p className="cofat-products-cta-lead mb-5">
                {t.needTailoredSolution}
              </p>
              
              <div className="cofat-products-cta-buttons">
                <Link to="/contact" className="cofat-products-btn cofat-products-btn-primary">
                  <FontAwesomeIcon icon={faRocket} className="me-2" />
                  {t.contactSales}
                </Link>
                
                <Link to="/samples" className="cofat-products-btn cofat-products-btn-secondary">
                  <FontAwesomeIcon icon={faFileContract} className="me-2" />
                  {t.requestSample}
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Products;