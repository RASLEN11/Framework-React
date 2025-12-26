import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUserGraduate,
  faProjectDiagram,
  faCertificate,
  faUsers,
  faCarBattery,
  faMicrochip,
  faRobot,
  faGraduationCap,
  faHandHoldingHeart,
  faGlobeEurope,
  faEnvelope,
  faChevronDown,
  faRocket
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Careers.css';

const Careers = () => {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();

  // Get current translations
  const t = translations[language] || translations['en'];

  const stats = [
    { number: 85, icon: faUserGraduate, label: t.engineeringStaff },
    { number: 12, icon: faProjectDiagram, label: t.rdProjects },
    { number: 5, icon: faCertificate, label: t.trainingPrograms },
    { number: 500, icon: faUsers, label: t.teamMembers }
  ];

  const positions = [
    {
      icon: faCarBattery,
      title: t.electricalDesignEngineer,
      desc: language === 'en'
        ? 'Design and develop automotive wiring systems for global vehicle manufacturers.'
        : 'Concevoir et développer des systèmes de câblage automobile pour constructeurs mondiaux.'
    },
    {
      icon: faMicrochip,
      title: t.qualityAssuranceSpecialist,
      desc: language === 'en'
        ? 'Ensure our wiring systems meet international automotive quality standards.'
        : 'Garantir que nos systèmes de câblage respectent les standards qualité automobile internationaux.'
    },
    {
      icon: faRobot,
      title: t.automationTechnician,
      desc: language === 'en'
        ? 'Maintain and optimize our automated wiring harness production lines.'
        : 'Maintenir et optimiser nos lignes de production automatisées de faisceaux.'
    }
  ];

  const benefits = [
    {
      icon: faGraduationCap,
      title: t.professionalDevelopment,
      desc: language === 'en'
        ? 'Continuous training programs and opportunities for technical certification in automotive electrical systems.'
        : 'Programmes de formation continue et opportunités de certification technique en systèmes électriques automobiles.'
    },
    {
      icon: faHandHoldingHeart,
      title: t.comprehensiveBenefits,
      desc: language === 'en'
        ? 'Competitive salary, health insurance, and performance bonuses in a stable work environment.'
        : 'Salaire compétitif, assurance santé, et primes de performance dans un environnement de travail stable.'
    },
    {
      icon: faGlobeEurope,
      title: t.globalExposure,
      desc: language === 'en'
        ? 'Work with international automotive brands and contribute to cutting-edge vehicle technologies.'
        : 'Travailler avec des marques automobiles internationales et contribuer aux technologies véhicules de pointe.'
    }
  ];

  const processSteps = [
    {
      number: 1,
      title: t.application,
      desc: language === 'en'
        ? 'Submit your CV and cover letter through our portal'
        : 'Soumettre CV et lettre via notre portail'
    },
    {
      number: 2,
      title: t.technicalReview,
      desc: language === 'en'
        ? 'Our engineering team evaluates your qualifications'
        : 'Notre équipe ingénierie évalue vos qualifications'
    },
    {
      number: 3,
      title: t.interviews,
      desc: language === 'en'
        ? 'Meet with HR and technical managers'
        : 'Rencontre avec RH et managers techniques'
    },
    {
      number: 4,
      title: t.offer,
      desc: language === 'en'
        ? 'Successful candidates receive a competitive offer'
        : 'Candidats retenus reçoivent une offre compétitive'
    }
  ];

  useEffect(() => {
    // Counter animation
    const statNumbers = document.querySelectorAll('.cofat-careers-counter-number');
    statNumbers.forEach(number => {
      const target = parseInt(number.getAttribute('data-count'));
      const duration = 2000;
      const start = 0;
      const increment = target / (duration / 16);
      
      let current = start;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          clearInterval(timer);
          current = target;
        }
        number.textContent = Math.floor(current);
      }, 16);
    });

    // Animate feature cards
    const featureCards = document.querySelectorAll('.cofat-careers-feature-card');
    featureCards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(50px)';
      
      setTimeout(() => {
        card.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 100);
    });

    // Animate process steps
    const processStepsElements = document.querySelectorAll('.cofat-careers-process-step');
    processStepsElements.forEach((step, index) => {
      step.style.opacity = '0';
      step.style.transform = 'translateY(30px)';
      
      setTimeout(() => {
        step.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
        step.style.opacity = '1';
        step.style.transform = 'translateY(0)';
      }, index * 200);
    });
  }, []);

  return (
    <div className={`cofat-careers-page ${theme === 'dark' ? 'dark-theme' : ''}`}>      
      <main id="cofat-careers-main-content">
        {/* Hero Section */}
        <section className="cofat-careers-hero text-white py-5" aria-label="Careers hero">
          <div className="cofat-careers-hero-bg"></div>
          <Container className="text-center position-relative">
            <div className="cofat-careers-hero-content">
              <h1 className="display-4 fw-bold mb-3 cofat-careers-animate-title">
                {t.joinEngineeringTeam}
              </h1>
              <p className="lead mb-4 cofat-careers-animate-subtitle">
                {language === 'en'
                  ? 'Be part of Tunisia\'s premier automotive wiring systems manufacturer and work with global vehicle brands'
                  : 'Faites partie du premier fabricant tunisien de systèmes de câblage automobile et travaillez avec des marques véhicules mondiales'}
              </p>
            </div>
          </Container>
          <div className="cofat-careers-hero-scroll" aria-hidden="true">
            <FontAwesomeIcon icon={faChevronDown} />
          </div>
        </section>

        {/* Stats Section */}
        <section className="cofat-careers-stats py-5" aria-label="Statistics">
          <Container>
            <Row className="g-4 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="col-md-3 col-6">
                  <div className="cofat-careers-stat-card">
                    <div className="cofat-careers-stat-icon">
                      <FontAwesomeIcon icon={stat.icon} aria-hidden="true" />
                    </div>
                    <h3 className="cofat-careers-stat-number cofat-careers-counter-number" data-count={stat.number}>0</h3>
                    <p className="cofat-careers-stat-label">{stat.label}</p>
                  </div>
                </div>
              ))}
            </Row>
          </Container>
        </section>
        
        {/* Open Positions Section */}
        <section id="cofat-careers-open-positions" className="cofat-careers-features py-5" aria-label="Open positions">
          <Container>
            <div className="text-center mb-5">
              <h2 className="cofat-careers-section-title">
                {t.openPositions}
              </h2>
              <p className="lead">
                {language === 'en'
                  ? 'Join our team of automotive electrical systems specialists and grow your career'
                  : 'Rejoignez notre équipe de spécialistes systèmes électriques automobile et développez votre carrière'}
              </p>
            </div>
            <Row className="justify-content-center g-4">
              {positions.map((position, index) => (
                <div key={index} className="col-lg-4 col-md-6">
                  <div className="cofat-careers-feature-card h-100">
                    <div className="cofat-careers-feature-icon mb-3">
                      <FontAwesomeIcon icon={position.icon} aria-hidden="true" />
                    </div>
                    <h3 className="h5">{position.title}</h3>
                    <p className="mb-3">{position.desc}</p>
                    <Link to="/contact" className="cofat-careers-btn cofat-careers-btn-primary">
                      {t.applyNow}
                    </Link>
                  </div>
                </div>
              ))}
            </Row>
          </Container>
        </section>

        {/* Benefits Section */}
        <section className="cofat-careers-benefits py-5" aria-label="Benefits">
          <Container>
            <div className="text-center mb-5">
              <h2 className="cofat-careers-section-title">
                {t.whyJoinCofat}
              </h2>
              <p className="lead">
                {language === 'en'
                  ? 'We invest in our team\'s growth and provide a rewarding work environment'
                  : 'Nous investissons dans la croissance de notre équipe et offrons un environnement de travail gratifiant'}
              </p>
            </div>
            <Row className="g-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="col-md-4">
                  <div className="cofat-careers-feature-card h-100">
                    <div className="cofat-careers-feature-icon mb-3">
                      <FontAwesomeIcon icon={benefit.icon} aria-hidden="true" />
                    </div>
                    <h3 className="h5">{benefit.title}</h3>
                    <p>{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </Row>
          </Container>
        </section>

        {/* CTA Section */}
        <section className="cofat-careers-cta py-5 text-white text-center" aria-label="Call to action">
          <div className="cofat-careers-cta-overlay"></div>
          <Container className="position-relative">
            <div className="cofat-careers-cta-content">
              <h2 className="mb-4">
                {t.readyPowerFuture}
              </h2>
              <p className="lead mb-4 cofat-careers-cta-lead">
                {language === 'en'
                  ? 'Submit your application or contact our HR department to learn more about career opportunities at COFAT Kairouan.'
                  : 'Soumettez votre candidature ou contactez notre département RH pour en savoir plus sur les opportunités de carrière chez COFAT Kairouan.'}
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/contact" className="cofat-careers-btn cofat-careers-btn-light btn-lg px-4">
                  <FontAwesomeIcon icon={faEnvelope} className="me-2" aria-hidden="true" />
                  {t.contactHr}
                </Link>
                <Link to="/apply" className="cofat-careers-btn cofat-careers-btn-primary btn-lg px-4">
                  <FontAwesomeIcon icon={faRocket} className="me-2" aria-hidden="true" />
                  {t.applyNow}
                </Link>
              </div>
            </div>
          </Container>
        </section>

        {/* Application Process Section */}
        <section className="cofat-careers-process py-5" aria-label="Application process">
          <Container>
            <div className="text-center mb-5">
              <h2 className="cofat-careers-section-title">
                {t.ourHiringProcess}
              </h2>
              <p className="lead cofat-careers-section-subtitle">
                {language === 'en'
                  ? 'Transparent and efficient recruitment for the best talent'
                  : 'Recrutement transparent et efficace pour les meilleurs talents'}
              </p>
            </div>
            <Row className="g-4 justify-content-center">
              {processSteps.map((step, index) => (
                <div key={index} className="col-lg-3 col-md-6">
                  <div className="cofat-careers-process-step">
                    <div className="cofat-careers-step-number">{step.number}</div>
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </Row>
          </Container>
        </section>
      </main>
    </div>
  );
};

export default Careers;