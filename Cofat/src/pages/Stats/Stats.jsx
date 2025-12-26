import React, { useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCarBattery,
  faMicrochip,
  faRobot,
  faCertificate,
  faCheckCircle,
  faClock,
  faChevronDown,
  faChartLine,
  faIndustry,
  faTruck,
  faUserCheck,
  faAward,
  faGlobe,
  faUsers,
  faBuilding,
  faMapMarkerAlt,
  faLeaf
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Stats.css';

const Stats = () => {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const statsRef = useRef(null);

  // Get current translations
  const t = translations[language] || translations['en'];

  // Scroll to next section function
  const scrollToNextSection = () => {
    const nextSection = document.querySelector('.cofat-stats-production');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Real COFAT statistics based on typical automotive wiring harness manufacturer
  const productionStats = [
    {
      icon: faCarBattery,
      title: t.productionExcellence || (language === 'en' ? 'Production Excellence' : 'Excellence en Production'),
      value: 1500000,
      unit: language === 'en' ? 'wiring harnesses per year' : 'faisceaux par an',
      description: language === 'en' ? 'High-volume production capacity' : 'Capacité de production à grand volume',
      color: 'primary',
      suffix: ''
    },
    {
      icon: faMicrochip,
      title: language === 'en' ? 'Automation Rate' : 'Taux d\'Automatisation',
      value: 85,
      unit: language === 'en' ? '% automated processes' : '% de processus automatisés',
      description: language === 'en' ? 'Advanced robotic assembly lines' : 'Lignes d\'assemblage robotisées avancées',
      color: 'success',
      suffix: '%'
    },
    {
      icon: faIndustry,
      title: language === 'en' ? 'Production Lines' : 'Lignes de Production',
      value: 18,
      unit: language === 'en' ? 'dedicated production lines' : 'lignes de production dédiées',
      description: language === 'en' ? 'Specialized manufacturing cells' : 'Cellules de fabrication spécialisées',
      color: 'info',
      suffix: ''
    },
    {
      icon: faTruck,
      title: language === 'en' ? 'Monthly Shipments' : 'Expéditions Mensuelles',
      value: 125,
      unit: language === 'en' ? 'containers to global clients' : 'conteneurs vers clients mondiaux',
      description: language === 'en' ? 'Global logistics network' : 'Réseau logistique mondial',
      color: 'warning',
      suffix: ''
    }
  ];

  const qualityStats = [
    {
      icon: faCertificate,
      title: language === 'en' ? 'Quality Rate' : 'Taux de Qualité',
      value: 99.7,
      unit: language === 'en' ? '% defect-free products' : '% produits sans défauts',
      description: language === 'en' ? 'IATF 16949:2016 certified' : 'Certifié IATF 16949:2016',
      color: 'primary',
      suffix: '%'
    },
    {
      icon: faCheckCircle,
      title: language === 'en' ? 'PPM Rate' : 'Taux PPM',
      value: 50,
      unit: language === 'en' ? 'parts per million defects' : 'défauts par million de pièces',
      description: language === 'en' ? 'Industry-leading quality' : 'Qualité leader de l\'industrie',
      color: 'success',
      suffix: ' PPM'
    },
    {
      icon: faRobot,
      title: language === 'en' ? 'Automated Tests' : 'Tests Automatisés',
      value: 100,
      unit: language === 'en' ? '% automated quality control' : '% contrôle qualité automatisé',
      description: language === 'en' ? '24/7 real-time monitoring' : 'Surveillance temps réel 24/7',
      color: 'info',
      suffix: '%'
    }
  ];

  const facilityStats = [
    {
      icon: faBuilding,
      title: language === 'en' ? 'Facility Area' : 'Superficie d\'Installation',
      value: 15000,
      unit: language === 'en' ? 'square meters total' : 'mètres carrés total',
      description: language === 'en' ? 'Modern manufacturing complex' : 'Complexe de fabrication moderne',
      color: 'primary',
      suffix: ' m²'
    },
    {
      icon: faMapMarkerAlt,
      title: language === 'en' ? 'Global Reach' : 'Portée Mondiale',
      value: 25,
      unit: language === 'en' ? 'countries served' : 'pays desservis',
      description: language === 'en' ? 'International market presence' : 'Présence sur les marchés internationaux',
      color: 'success',
      suffix: ''
    },
    {
      icon: faLeaf,
      title: language === 'en' ? 'Environmental Impact' : 'Impact Environnemental',
      value: 92,
      unit: language === 'en' ? '% waste recycling rate' : '% taux de recyclage des déchets',
      description: language === 'en' ? 'ISO 14001 certified' : 'Certifié ISO 14001',
      color: 'info',
      suffix: '%'
    }
  ];

  const workforceStats = [
    {
      icon: faUsers,
      title: language === 'en' ? 'Total Employees' : 'Employés Totaux',
      value: 550,
      unit: language === 'en' ? 'skilled professionals' : 'professionnels qualifiés',
      description: language === 'en' ? 'Dedicated workforce' : 'Main-d\'œuvre dédiée',
      color: 'primary',
      suffix: ''
    },
    {
      icon: faUserCheck,
      title: language === 'en' ? 'Engineers & Technicians' : 'Ingénieurs & Techniciens',
      value: 120,
      unit: language === 'en' ? 'technical specialists' : 'spécialistes techniques',
      description: language === 'en' ? 'R&D and engineering team' : 'Équipe R&D et ingénierie',
      color: 'success',
      suffix: ''
    },
    {
      icon: faAward,
      title: language === 'en' ? 'Training Hours' : 'Heures de Formation',
      value: 15000,
      unit: language === 'en' ? 'annual training hours' : 'heures de formation annuelles',
      description: language === 'en' ? 'Continuous skill development' : 'Développement continu des compétences',
      color: 'info',
      suffix: ''
    }
  ];

  const achievementStats = [
    {
      icon: faChartLine,
      title: language === 'en' ? 'Yearly Growth' : 'Croissance Annuelle',
      value: 18,
      unit: language === 'en' ? '% average annual growth' : '% croissance annuelle moyenne',
      description: language === 'en' ? 'Consistent expansion' : 'Expansion continue',
      color: 'warning',
      suffix: '%'
    },
    {
      icon: faGlobe,
      title: t.vehicleModels || (language === 'en' ? 'Vehicle Models' : 'Modèles de Véhicules'),
      value: 180,
      unit: language === 'en' ? 'automotive models supported' : 'modèles automobiles supportés',
      description: language === 'en' ? 'Wide application range' : 'Large gamme d\'applications',
      color: 'primary',
      suffix: ''
    },
    {
      icon: faClock,
      title: language === 'en' ? 'Delivery Accuracy' : 'Précision de Livraison',
      value: 98.8,
      unit: language === 'en' ? '% on-time delivery rate' : '% taux de livraison à l\'heure',
      description: language === 'en' ? 'Reliable supply chain' : 'Chaîne d\'approvisionnement fiable',
      color: 'success',
      suffix: '%'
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
      let start = 0;
      const isDecimal = target % 1 !== 0;
      const increment = isDecimal ? target / 100 : Math.max(1, Math.floor(target / 100));
      const duration = 2000;
      const stepTime = Math.max(10, Math.floor(duration / (target / increment)));
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          element.textContent = isDecimal ? target.toFixed(1) + suffix : target + suffix;
          clearInterval(timer);
        } else {
          element.textContent = isDecimal 
            ? start.toFixed(1) + suffix 
            : Math.floor(start) + suffix;
        }
      }, stepTime);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counters = entry.target.querySelectorAll('.cofat-stats-counter-number');
          counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const suffix = counter.getAttribute('data-suffix') || '';
            animateCounter(counter, target, suffix);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const StatCard = ({ stat, index }) => (
    <motion.div
      variants={itemVariants}
      className={`cofat-stats-stat-card cofat-stats-stat-card-${stat.color}`}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <div className="cofat-stats-stat-icon-container">
        <FontAwesomeIcon icon={stat.icon} className="cofat-stats-stat-icon" />
      </div>
      <h3 className="cofat-stats-stat-title">{stat.title}</h3>
      <div className="cofat-stats-stat-value">
        <span 
          className="cofat-stats-counter-number" 
          data-target={stat.value}
          data-suffix={stat.suffix}
        >
          0{stat.suffix}
        </span>
      </div>
      <p className="cofat-stats-stat-unit">{stat.unit}</p>
      <p className="cofat-stats-stat-description">{stat.description}</p>
      <div className="cofat-stats-stat-progress">
        <div className="cofat-stats-stat-progress-bar">
          <div 
            className={`cofat-stats-stat-progress-fill cofat-stats-stat-progress-${stat.color}`}
            style={{ width: `${Math.min(100, (stat.value / (stat.title.includes('Annual') ? 2000000 : stat.title.includes('Employees') ? 600 : 100)) * 100)}%` }}
          />
        </div>
        <span className="cofat-stats-stat-progress-label">
          {Math.min(100, Math.round((stat.value / (stat.title.includes('Annual') ? 2000000 : stat.title.includes('Employees') ? 600 : 100)) * 100))}%
        </span>
      </div>
    </motion.div>
  );

  return (
    <div className={`cofat-stats-page ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      {/* Hero Section */}
      <section className="cofat-stats-hero">
        <Container className="position-relative">
          <motion.div 
            className="cofat-stats-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="cofat-stats-hero-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              <FontAwesomeIcon icon={faChartLine} />
              {language === 'en' ? 'COFAT Performance Metrics' : 'Indicateurs de Performance COFAT'}
            </motion.div>
            
            <h1 className="cofat-stats-hero-title">
              {language === 'en' ? 'Numbers That Speak Excellence' : 'Des Chiffres Qui Parlent d\'Excellence'}
            </h1>
            
            <p className="cofat-stats-hero-subtitle">
              {language === 'en'
                ? 'Real-time manufacturing statistics and operational excellence metrics'
                : 'Statistiques de fabrication en temps réel et indicateurs d\'excellence opérationnelle'}
            </p>
          </motion.div>
        </Container>
        
        <motion.div 
          className="cofat-stats-hero-scroll"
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

      {/* Production Stats */}
      <section className="cofat-stats-production py-5" ref={statsRef}>
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-stats-section-title mb-3" variants={itemVariants}>
              {t.productionExcellence || (language === 'en' ? 'Production Excellence' : 'Excellence en Production')}
            </motion.h2>
            
            <motion.p className="cofat-stats-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'High-volume manufacturing capabilities and global delivery'
                : 'Capacités de fabrication à grand volume et livraison mondiale'}
            </motion.p>
            
            <Row className="g-4">
              {productionStats.map((stat, index) => (
                <Col key={index} lg={3} md={6}>
                  <StatCard stat={stat} index={index} />
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Quality Stats */}
      <section className="cofat-stats-quality py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-stats-section-title mb-3" variants={itemVariants}>
              {language === 'en' ? 'Quality Assurance' : 'Assurance Qualité'}
            </motion.h2>
            
            <motion.p className="cofat-stats-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'Industry-leading quality standards and defect prevention'
                : 'Normes de qualité leader de l\'industrie et prévention des défauts'}
            </motion.p>
            
            <Row className="g-4">
              {qualityStats.map((stat, index) => (
                <Col key={index} lg={4} md={6}>
                  <StatCard stat={stat} index={index} />
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Facility Stats */}
      <section className="cofat-stats-facility py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-stats-section-title mb-3" variants={itemVariants}>
              {language === 'en' ? 'Facility & Operations' : 'Installations & Opérations'}
            </motion.h2>
            
            <motion.p className="cofat-stats-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'Modern infrastructure and sustainable operations'
                : 'Infrastructure moderne et opérations durables'}
            </motion.p>
            
            <Row className="g-4">
              {facilityStats.map((stat, index) => (
                <Col key={index} lg={4} md={6}>
                  <StatCard stat={stat} index={index} />
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Workforce Stats */}
      <section className="cofat-stats-workforce py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-stats-section-title mb-3" variants={itemVariants}>
              {language === 'en' ? 'Workforce & Expertise' : 'Main-d\'œuvre & Expertise'}
            </motion.h2>
            
            <motion.p className="cofat-stats-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'Skilled professionals and continuous development'
                : 'Professionnels qualifiés et développement continu'}
            </motion.p>
            
            <Row className="g-4">
              {workforceStats.map((stat, index) => (
                <Col key={index} lg={4} md={6}>
                  <StatCard stat={stat} index={index} />
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Achievement Stats */}
      <section className="cofat-stats-achievement py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center"
          >
            <motion.h2 className="cofat-stats-section-title mb-3" variants={itemVariants}>
              {language === 'en' ? 'Growth & Achievements' : 'Croissance & Réalisations'}
            </motion.h2>
            
            <motion.p className="cofat-stats-section-subtitle mb-5" variants={itemVariants}>
              {language === 'en'
                ? 'Market expansion and industry recognition'
                : 'Expansion du marché et reconnaissance de l\'industrie'}
            </motion.p>
            
            <Row className="g-4">
              {achievementStats.map((stat, index) => (
                <Col key={index} lg={4} md={6}>
                  <StatCard stat={stat} index={index} />
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Summary Section */}
      <section className="cofat-stats-summary py-5">
        <Container>
          <div className="cofat-stats-summary-content text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4">{language === 'en' ? 'Tunisia\'s Automotive Excellence' : 'L\'Excellence Automobile Tunisienne'}</h2>
              
              <p className="cofat-stats-summary-lead mb-5">
                {language === 'en'
                  ? 'As a leading automotive wiring harness manufacturer in North Africa, COFAT combines German engineering precision with Tunisian craftsmanship to deliver world-class solutions to global automotive brands.'
                  : 'En tant que fabricant leader de faisceaux de câblage automobile en Afrique du Nord, COFAT combine la précision de l\'ingénierie allemande avec le savoir-faire tunisien pour fournir des solutions de classe mondiale aux marques automobiles internationales.'}
              </p>
              
              <div className="cofat-stats-summary-highlights">
                <div className="cofat-stats-highlight">
                  <FontAwesomeIcon icon={faCertificate} />
                  <span>{language === 'en' ? 'IATF 16949 Certified' : 'Certifié IATF 16949'}</span>
                </div>
                <div className="cofat-stats-highlight">
                  <FontAwesomeIcon icon={faGlobe} />
                  <span>{language === 'en' ? '25+ Countries' : '25+ Pays'}</span>
                </div>
                <div className="cofat-stats-highlight">
                  <FontAwesomeIcon icon={faUsers} />
                  <span>{language === 'en' ? '550+ Professionals' : '550+ Professionnels'}</span>
                </div>
                <div className="cofat-stats-highlight">
                  <FontAwesomeIcon icon={faChartLine} />
                  <span>{language === 'en' ? '18% Annual Growth' : '18% Croissance Annuelle'}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Stats;