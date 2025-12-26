import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Carousel } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faAward,
  faLightbulb,
  faLeaf,
  faHandshake,
  faCheckCircle,
  faEnvelope,
  faBoxOpen,
  faQuoteLeft,
  faChevronDown,
  faBuilding,
  faIndustry,
  faUsers,
  faChartLine
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './About.css';

const About = () => {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const statsRef = useRef(null);

  // Get current translations
  const t = translations[language] || translations['en'];

  // Scroll to next section function
  const scrollToNextSection = () => {
    const nextSection = document.querySelector('.cofat-about-overview');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { 
      number: 25,
      label: t.yearsExcellence,
      icon: faChartLine
    },
    { 
      number: 500,
      label: t.dedicatedProfessionals,
      icon: faUsers
    },
    { 
      number: 12,
      label: t.millionUnits,
      suffix: 'M+',
      icon: faIndustry
    }
  ];

  const coreValues = [
    {
      icon: faAward,
      title: t.quality,
      description: language === 'en' 
        ? 'Certified to IATF 16949:2016 standards, we implement a zero-defect policy with automated optical inspection and 100% electrical testing.'
        : 'Certifié IATF 16949:2016, nous appliquons une politique zéro défaut avec inspection optique automatisée et test électrique 100%.'
    },
    {
      icon: faLightbulb,
      title: t.technicalInnovation,
      description: language === 'en'
        ? 'Our 30-engineer R&D center develops next-gen solutions for high-voltage systems, advanced driver assistance, and smart wiring architectures.'
        : 'Notre centre R&D de 30 ingénieurs développe des solutions nouvelle génération pour systèmes haute tension, aide à la conduite et architectures intelligentes.'
    },
    {
      icon: faLeaf,
      title: t.sustainableOperations,
      description: language === 'en'
        ? 'ISO 14001 certified with solar-powered facilities, 92% waste recycling rate, and lead-free manufacturing processes.'
        : 'Certifié ISO 14001 avec installations solaires, taux de recyclage 92% et procédés de fabrication sans plomb.'
    },
    {
      icon: faHandshake,
      title: t.customerPartnership,
      description: language === 'en'
        ? 'Co-development programs with OEMs, just-in-time delivery to 15 countries, and 24/7 technical support.'
        : 'Programmes de co-développement avec équipementiers, livraison just-in-time à 15 pays et support technique 24/7.'
    }
  ];

  const manufacturingFeatures = language === 'en' 
    ? [
        '18 fully automated Komax cutting/stripping lines',
        '12 robotic crimping stations with vision systems',
        'Climate-controlled ESD-protected assembly areas',
        'In-house UL-approved testing laboratory',
        'Industry 4.0 data integration for real-time monitoring'
      ]
    : [
        '18 lignes Komax de coupe/dénudage entièrement automatisées',
        '12 stations de sertissage robotisées avec systèmes de vision',
        'Zones d\'assemblage climatisées protégées contre les décharges électrostatiques',
        'Laboratoire d\'essais interne approuvé UL',
        'Intégration de données Industrie 4.0 pour surveillance en temps réel'
      ];

  const galleryItems = [
    {
      image: '/images/About/cofat-production-line.png',
      title: language === 'en' ? 'Automated Production' : 'Production Automatisée',
      alt: language === 'en' 
        ? 'COFAT\'s fully automated wiring harness production line'
        : 'Ligne de production automatisée de faisceaux COFAT'
    },
    {
      image: '/images/About/cofat-quality-control.png',
      title: language === 'en' ? 'Quality Assurance' : 'Contrôle Qualité',
      alt: language === 'en'
        ? 'COFAT technician performing final quality inspection'
        : 'Technicien COFAT réalisant l\'inspection qualité finale'
    },
    {
      image: '/images/About/cofat-rd-lab.png',
      title: language === 'en' ? 'R&D Innovation' : 'Innovation R&D',
      alt: language === 'en'
        ? 'COFAT engineers developing next-generation wiring systems'
        : 'Ingénieurs COFAT développant des systèmes de câblage nouvelle génération'
    }
  ];

  const clients = [
    { logo: '/images/About/clients/volkswagen.png', alt: 'Volkswagen Group' },
    { logo: '/images/About/clients/renault.svg', alt: 'Renault-Nissan-Mitsubishi Alliance' },
    { logo: '/images/About/clients/peugeot.svg', alt: 'Stellantis Group' },
    { logo: '/images/About/clients/stellantis.png', alt: 'Stellantis' },
    { logo: '/images/About/clients/bosch.png', alt: 'Bosch Automotive' },
    { logo: '/images/About/clients/valeo.png', alt: 'Valeo Group' }
  ];

  const testimonials = [
    {
      name: 'Pierre Lefèvre',
      position: language === 'en' 
        ? 'Senior Procurement Director, Volkswagen Group'
        : 'Directeur Achats Senior, Groupe Volkswagen',
      quote: language === 'en'
        ? '"COFAT has been our strategic wiring harness supplier since 2015. Their technical expertise in high-voltage systems and consistent quality have been crucial for our electric vehicle programs across Europe and North Africa."'
        : '"COFAT est notre fournisseur stratégique de faisceaux de câblage depuis 2015. Leur expertise technique en systèmes haute tension et leur qualité constante ont été cruciales pour nos programmes véhicules électriques en Europe et Afrique du Nord."',
      image: '/images/testimonials/client1.jpg',
      clientLogo: '/images/About/clients/volkswagen.png'
    },
    {
      name: 'Amina Ben Salah',
      position: language === 'en'
        ? 'Supply Chain Manager, Renault-Nissan-Mitsubishi'
        : 'Responsable Supply Chain, Renault-Nissan-Mitsubishi',
      quote: language === 'en'
        ? '"COFAT\'s Tunisian operation delivers German-level quality at competitive costs. Their just-in-time delivery to our Tangier plant has never missed a deadline, even during peak production periods."'
        : '"L\'opération tunisienne de COFAT offre une qualité niveau allemand à des coûts compétitifs. Leur livraison just-in-time à notre usine de Tanger n\'a jamais manqué une échéance, même en périodes de production intensive."',
      image: '/images/testimonials/client2.jpg',
      clientLogo: '/images/About/clients/renault.svg'
    },
    {
      name: 'Thomas Müller',
      position: language === 'en'
        ? 'Chief Engineer, Stellantis Electric Vehicles'
        : 'Ingénieur en Chef, Véhicules Électriques Stellantis',
      quote: language === 'en'
        ? '"The engineering collaboration with COFAT on our new EV platform reduced wiring weight by 18% while improving reliability. Their Tunisian-German technical team brings exceptional value."'
        : '"La collaboration technique avec COFAT sur notre nouvelle plateforme EV a réduit le poids du câblage de 18% tout en améliorant la fiabilité. Leur équipe technique tuniso-allemande apporte une valeur exceptionnelle."',
      image: '/images/testimonials/client3.jpg',
      clientLogo: '/images/About/clients/peugeot.svg'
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
    const animateCounter = (element, target, suffix = '') => {
      let count = 0;
      const increment = target / 50;
      const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
          element.textContent = target + suffix;
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(count) + suffix;
        }
      }, 20);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counters = entry.target.querySelectorAll('.cofat-about-counter-number');
          counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const suffix = counter.getAttribute('data-suffix') || '';
            animateCounter(counter, target, suffix);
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
    <div className={`cofat-about-page ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      {/* Hero Section */}
      <section className="cofat-about-hero">
        <Container className="position-relative">
          <motion.div 
            className="cofat-about-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="cofat-about-hero-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              <FontAwesomeIcon icon={faBuilding} />
              {language === 'en' ? 'About COFAT Kairouan' : 'À Propos de COFAT Kairouan'}
            </motion.div>
            
            <h1 className="cofat-about-hero-title">
              {language === 'en' 
                ? 'Pioneering Automotive Wiring Solutions Since 1995'
                : 'Solutions de Câblage Automobile Innovantes Depuis 1995'}
            </h1>
            
            <p className="cofat-about-hero-subtitle">
              {language === 'en' 
                ? 'From Local Expertise to Global Automotive Partner'
                : 'De l\'Expertise Locale au Partenaire Automobile Mondial'}
            </p>
          </motion.div>
        </Container>
        
        <motion.div 
          className="cofat-about-hero-scroll"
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

      {/* Company Overview */}
      <section className="cofat-about-overview py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={containerVariants}
              >
                <motion.h2 className="cofat-about-section-title mb-4" variants={itemVariants}>
                  {t.ourStory}
                </motion.h2>
                
                <motion.p className="lead mb-3" variants={itemVariants}>
                  {language === 'en'
                    ? 'Established in Kairouan, Tunisia, COFAT has evolved from a modest local enterprise to a globally recognized Tier 1 supplier of automotive wiring systems.'
                    : 'Établie à Kairouan, Tunisie, COFAT a évolué d\'une entreprise locale modeste à un fournisseur Tier 1 mondialement reconnu de systèmes de câblage automobile.'}
                </motion.p>
                
                <motion.p variants={itemVariants}>
                  {language === 'en'
                    ? 'With our state-of-the-art 15,000 m² manufacturing facility, we deliver precision-engineered wiring harnesses and electrical distribution systems to leading automotive brands across Europe, Africa, and the Middle East.'
                    : 'Avec notre installation de fabrication de 15 000 m² dernier cri, nous livrons des faisceaux de câblage et systèmes de distribution électrique de précision aux principales marques automobiles en Europe, Afrique et Moyen-Orient.'}
                </motion.p>

                <motion.div 
                  ref={statsRef}
                  className="cofat-about-stats mt-4"
                  variants={itemVariants}
                >
                  <Row>
                    {stats.map((stat, index) => (
                      <Col key={index} sm={4} className="mb-3 mb-sm-0">
                        <motion.div
                          className="cofat-about-stat-item"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                        >
                          <FontAwesomeIcon icon={stat.icon} className="cofat-about-stat-icon mb-2" />
                          <h3 className="cofat-about-stat-number mb-2">
                            <span 
                              className="cofat-about-counter-number" 
                              data-target={stat.number} 
                              data-suffix={stat.suffix || ''}
                            >
                              0{stat.suffix || ''}
                            </span>
                          </h3>
                          <p className="cofat-about-stat-label">{stat.label}</p>
                        </motion.div>
                      </Col>
                    ))}
                  </Row>
                </motion.div>
              </motion.div>
            </Col>
            
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="cofat-about-image-container"
                whileHover={{ scale: 1.02 }}
              >
                <img 
                  src="/images/About/cofat-building.png" 
                  alt={language === 'en'
                    ? 'COFAT Kairouan headquarters and manufacturing facility'
                    : 'Siège et installation de fabrication COFAT Kairouan'}
                  className="img-fluid"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3e%3crect width='400' height='300' fill='%23f0f0f0'/%3e%3ctext x='200' y='150' text-anchor='middle' dy='.3em' font-family='Arial' fill='%23999'%3eCOFAT Building%3c/text%3e%3c/svg%3e";
                  }}
                />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Core Values */}
      <section className="cofat-about-values py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-about-section-title mb-3" variants={itemVariants}>
              {t.ourCoreValues}
            </motion.h2>
            
            <motion.p className="cofat-about-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'The foundation of our corporate identity and operational philosophy'
                : 'Le fondement de notre identité d\'entreprise et philosophie opérationnelle'}
            </motion.p>
            
            <Row className="g-4 justify-content-center">
              {coreValues.map((value, index) => (
                <Col key={index} lg={3} md={6}>
                  <motion.div
                    variants={itemVariants}
                    className="cofat-about-value-card"
                    whileHover={{ y: -10, transition: { duration: 0.2 } }}
                  >
                    <div className="cofat-about-value-icon">
                      <FontAwesomeIcon icon={value.icon} />
                    </div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Manufacturing Excellence */}
      <section className="cofat-about-manufacturing py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="order-lg-2 mb-4 mb-lg-0">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={containerVariants}
              >
                <motion.h2 className="cofat-about-section-title mb-4" variants={itemVariants}>
                  {t.manufacturingExcellence}
                </motion.h2>
                
                <motion.p className="lead mb-4" variants={itemVariants}>
                  {language === 'en'
                    ? 'Our Kairouan Industrial Park facility integrates German engineering with Tunisian craftsmanship to deliver world-class automotive components.'
                    : 'Notre installation du Parc Industriel de Kairouan intègre l\'ingénierie allemande et le savoir-faire tunisien pour livrer des composants automobile de classe mondiale.'}
                </motion.p>
                
                <ul className="cofat-about-features">
                  {manufacturingFeatures.map((feature, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="mb-3"
                    >
                      <FontAwesomeIcon icon={faCheckCircle} className="cofat-about-feature-check" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </Col>
            
            <Col lg={6} className="order-lg-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="cofat-about-manufacturing-image"
                whileHover={{ scale: 1.02 }}
              >
                <img 
                  src="/images/About/cofat-factory-floor.png" 
                  alt={language === 'en'
                    ? 'COFAT\'s advanced manufacturing facility with automated production lines'
                    : 'Installation de fabrication avancée COFAT avec lignes de production automatisées'}
                  className="img-fluid"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3e%3crect width='400' height='300' fill='%23f0f0f0'/%3e%3ctext x='200' y='150' text-anchor='middle' dy='.3em' font-family='Arial' fill='%23999'%3eFactory Floor%3c/text%3e%3c/svg%3e";
                  }}
                />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Gallery */}
      <section className="cofat-about-gallery py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-about-section-title mb-5" variants={itemVariants}>
              {t.facilities}
            </motion.h2>
            
            <Row className="g-4">
              {galleryItems.map((item, index) => (
                <Col key={index} md={4}>
                  <motion.div
                    variants={itemVariants}
                    className="cofat-about-gallery-item"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="cofat-about-gallery-image">
                      <img 
                        src={item.image} 
                        alt={item.alt}
                        className="img-fluid"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'%3e%3crect width='400' height='250' fill='%23f0f0f0'/%3e%3ctext x='200' y='125' text-anchor='middle' dy='.3em' font-family='Arial' fill='%23999'%3e" + encodeURIComponent(item.title) + "%3c/text%3e%3c/svg%3e";
                        }}
                      />
                      <div className="cofat-about-gallery-caption">
                        {item.title}
                      </div>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Clients */}
      <section className="cofat-about-clients py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-about-section-title mb-5" variants={itemVariants}>
              {t.ourTrustedPartners}
            </motion.h2>
            
            <Row className="justify-content-center align-items-center g-4">
              {clients.map((client, index) => (
                <Col key={index} xs={6} md={4} lg={2}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                    className="cofat-about-client-logo"
                  >
                    <img 
                      src={client.logo} 
                      alt={client.alt}
                      className="img-fluid cofat-about-client-img"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='150' height='60' viewBox='0 0 150 60'%3e%3crect width='150' height='60' fill='%23f0f0f0'/%3e%3ctext x='75' y='30' text-anchor='middle' dy='.3em' font-family='Arial' font-size='10' fill='%23999'%3e" + encodeURIComponent(client.alt) + "%3c/text%3e%3c/svg%3e";
                      }}
                    />
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="cofat-about-testimonials py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="cofat-about-section-title">{t.trustedByLeaders}</h2>
            <p className="cofat-about-section-subtitle">
              {language === 'en'
                ? 'What our partners say about working with us'
                : 'Ce que nos partenaires disent de notre collaboration'}
            </p>
          </div>
          
          <Carousel indicators={false} className="cofat-about-testimonials-carousel" interval={5000}>
            {testimonials.map((testimonial, index) => (
              <Carousel.Item key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="cofat-about-testimonial-card"
                >
                  <Row className="align-items-center">
                    <Col md={4} className="text-center mb-4 mb-md-0">
                      <div className="cofat-about-testimonial-image-container mb-3">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="cofat-about-testimonial-img"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3e%3ccircle cx='60' cy='60' r='60' fill='%23ccc'/%3e%3ctext x='60' y='65' text-anchor='middle' dy='.3em' font-family='Arial' fill='white' font-size='20'%3e" + testimonial.name.charAt(0) + "%3c/text%3e%3c/svg%3e";
                          }}
                        />
                      </div>
                      <div className="cofat-about-client-logo d-inline-block">
                        <img 
                          src={testimonial.clientLogo} 
                          alt={`${testimonial.name} company logo`}
                          className="cofat-about-client-img"
                          style={{ height: '40px' }}
                        />
                      </div>
                    </Col>
                    <Col md={8}>
                      <div className="cofat-about-quote-icon">
                        <FontAwesomeIcon icon={faQuoteLeft} />
                      </div>
                      <blockquote className="cofat-about-testimonial-quote">
                        {testimonial.quote}
                      </blockquote>
                      <div className="cofat-about-client-info">
                        <h4>{testimonial.name}</h4>
                        <p>{testimonial.position}</p>
                      </div>
                    </Col>
                  </Row>
                </motion.div>
              </Carousel.Item>
            ))}
          </Carousel>
        </Container>
      </section>

      {/* CTA */}
      <section className="cofat-about-cta py-5">
        <Container>
          <div className="cofat-about-cta-content text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4">{t.readyToPartner}</h2>
              
              <p className="cofat-about-cta-lead mb-5">
                {language === 'en'
                  ? 'Whether you need standard wiring solutions or custom-developed systems for your next vehicle platform, our engineering team is ready to collaborate.'
                  : 'Que vous ayez besoin de solutions de câblage standard ou de systèmes sur mesure pour votre prochaine plateforme véhicule, notre équipe d\'ingénieurs est prête à collaborer.'}
              </p>
              
              <div className="cofat-about-cta-buttons">
                <Link to="/contact" className="cofat-about-btn cofat-about-btn-primary">
                  <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                  {t.contactOurTeam}
                </Link>
                
                <Link to="/services" className="cofat-about-btn cofat-about-btn-secondary">
                  <FontAwesomeIcon icon={faBoxOpen} className="me-2" />
                  {t.exploreOurSolutions}
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default About;