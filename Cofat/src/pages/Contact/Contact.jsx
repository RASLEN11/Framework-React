import React, { useState } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser,
  faEnvelope,
  faCommentDots,
  faPaperPlane,
  faMapMarkerAlt,
  faPhoneAlt,
  faChevronDown,
  faHeadset,
  faClock,
  faBuilding
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Contact.css';

const Contact = () => {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get current translations
  const t = translations[language] || translations['en'];

  // Scroll to next section function
  const scrollToNextSection = () => {
    const nextSection = document.querySelector('.cofat-contact-form-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const contactInfo = [
    {
      icon: faMapMarkerAlt,
      title: language === 'en' ? 'Our Headquarters' : 'Notre Siège',
      content: language === 'en'
        ? 'Industrial Zone Sidi Amor\n3100 Kairouan, Tunisia'
        : 'Zone Industrielle Sidi Amor\n3100 Kairouan, Tunisie',
      description: language === 'en'
        ? '15,000 m² state-of-the-art manufacturing facility'
        : 'Installation de fabrication de 15 000 m² dernier cri',
      link: 'https://maps.google.com/?q=Industrial+Zone+Sidi+Amor+Kairouan+Tunisia'
    },
    {
      icon: faPhoneAlt,
      title: language === 'en' ? 'Contact Center' : 'Centre de Contact',
      content: language === 'en'
        ? '+216 77 412 700\nTechnical Support: +216 77 412 701'
        : '+216 77 412 700\nSupport Technique: +216 77 412 701',
      description: language === 'en'
        ? 'Mon-Fri: 8:00 AM - 5:00 PM (GMT+1)'
        : 'Lun-Ven: 8h00 - 17h00 (GMT+1)',
      link: 'tel:+21677412700'
    },
    {
      icon: faEnvelope,
      title: language === 'en' ? 'Email Communications' : 'Communications Email',
      content: 'contact@cofat.com.tn\nsupport@cofat.com.tn\nsales@cofat.com.tn',
      description: language === 'en' ? '24-48 hour response time' : 'Temps de réponse 24-48 heures',
      link: 'mailto:contact@cofat.com.tn'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = t.nameRequired;
    }
    
    if (!formData.email.trim()) {
      newErrors.email = t.emailRequired;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t.emailInvalid;
    }
    
    if (!formData.company.trim()) {
      newErrors.company = language === 'en' ? 'Company is required' : 'L\'entreprise est requise';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = t.messageRequired;
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      
      try {
        // In a real application, you would send this to your backend
        // For now, we'll simulate an API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setSuccessMessage(t.thankYouMessage);
        setFormData({ 
          name: '', 
          email: '', 
          company: '', 
          phone: '', 
          subject: '', 
          message: '' 
        });
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSuccessMessage('');
        }, 5000);
      } catch (error) {
        setErrors(prev => ({
          ...prev,
          submit: t.failedSend
        }));
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setErrors(validationErrors);
    }
  };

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

  return (
    <div className={`cofat-contact-page ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      {/* Hero Section */}
      <section className="cofat-contact-hero">
        <Container className="position-relative">
          <motion.div 
            className="cofat-contact-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="cofat-contact-hero-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              <FontAwesomeIcon icon={faHeadset} />
              {language === 'en' ? 'Contact COFAT' : 'Contactez COFAT'}
            </motion.div>
            
            <h1 className="cofat-contact-hero-title">
              {language === 'en'
                ? 'Connect With Automotive Wiring Experts'
                : 'Connectez-vous avec les Experts en Câblage Automobile'}
            </h1>
            
            <p className="cofat-contact-hero-subtitle">
              {language === 'en'
                ? 'From technical specifications to partnership opportunities, our team delivers German engineering quality with Tunisian responsiveness.'
                : 'Des spécifications techniques aux opportunités de partenariat, notre équipe offre une qualité d\'ingénierie allemande avec une réactivité tunisienne.'}
            </p>
          </motion.div>
        </Container>
        
        <motion.div 
          className="cofat-contact-hero-scroll"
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

      {/* Contact Form Section */}
      <section className="cofat-contact-form-section py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center mb-5"
          >
            <motion.h2 className="cofat-contact-section-title mb-3" variants={itemVariants}>
              {language === 'en' ? 'Start Your Project Inquiry' : 'Commencez Votre Demande de Projet'}
            </motion.h2>
            
            <motion.p className="cofat-contact-section-subtitle" variants={itemVariants}>
              {language === 'en'
                ? 'Complete this form and our technical team will provide a detailed response within 24 hours'
                : 'Remplissez ce formulaire et notre équipe technique répondra en détail dans les 24 heures'}
            </motion.p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="cofat-contact-card"
          >
            {successMessage && (
              <Alert 
                variant="success" 
                dismissible 
                onClose={() => setSuccessMessage('')}
                className="fade show cofat-contact-alert cofat-contact-alert-success"
              >
                {successMessage}
              </Alert>
            )}
            
            {errors.submit && (
              <Alert 
                variant="danger" 
                dismissible 
                onClose={() => setErrors(prev => ({ ...prev, submit: '' }))}
                className="cofat-contact-alert cofat-contact-alert-danger"
              >
                {errors.submit}
              </Alert>
            )}
            
            <form onSubmit={handleSubmit}>
              <Row className="g-3 mb-4">
                <Col md={6}>
                  <label htmlFor="cofat-contact-name" className="cofat-contact-form-label">
                    <FontAwesomeIcon icon={faUser} className="cofat-contact-form-icon" />
                    {t.fullName} *
                  </label>
                  <input
                    type="text"
                    className={`cofat-contact-form-control ${errors.name ? 'is-invalid' : ''}`}
                    id="cofat-contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={language === 'en' ? 'Enter your full name' : 'Entrez votre nom complet'}
                    required
                  />
                  {errors.name && <div className="cofat-contact-invalid-feedback d-block">{errors.name}</div>}
                </Col>
                
                <Col md={6}>
                  <label htmlFor="cofat-contact-email" className="cofat-contact-form-label">
                    <FontAwesomeIcon icon={faEnvelope} className="cofat-contact-form-icon" />
                    {language === 'en' ? 'Business Email' : 'Email Professionnel'} *
                  </label>
                  <input
                    type="email"
                    className={`cofat-contact-form-control ${errors.email ? 'is-invalid' : ''}`}
                    id="cofat-contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={language === 'en' ? 'name@company.com' : 'nom@entreprise.com'}
                    required
                  />
                  {errors.email && <div className="cofat-contact-invalid-feedback d-block">{errors.email}</div>}
                </Col>
              </Row>

              <Row className="g-3 mb-4">
                <Col md={6}>
                  <label htmlFor="cofat-contact-company" className="cofat-contact-form-label">
                    <FontAwesomeIcon icon={faBuilding} className="cofat-contact-form-icon" />
                    {language === 'en' ? 'Company / Organization' : 'Entreprise / Organisation'} *
                  </label>
                  <input
                    type="text"
                    className={`cofat-contact-form-control ${errors.company ? 'is-invalid' : ''}`}
                    id="cofat-contact-company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={language === 'en' ? 'Your company name' : 'Nom de votre entreprise'}
                    required
                  />
                  {errors.company && <div className="cofat-contact-invalid-feedback d-block">{errors.company}</div>}
                </Col>
                
                <Col md={6}>
                  <label htmlFor="cofat-contact-phone" className="cofat-contact-form-label">
                    <FontAwesomeIcon icon={faPhoneAlt} className="cofat-contact-form-icon" />
                    {language === 'en' ? 'Phone Number' : 'Numéro de Téléphone'}
                  </label>
                  <input
                    type="tel"
                    className="cofat-contact-form-control"
                    id="cofat-contact-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={language === 'en' ? '+1 (555) 123-4567' : '+33 1 23 45 67 89'}
                  />
                </Col>
              </Row>

              <div className="mb-4">
                <label htmlFor="cofat-contact-subject" className="cofat-contact-form-label">
                  <FontAwesomeIcon icon={faCommentDots} className="cofat-contact-form-icon" />
                  {language === 'en' ? 'Inquiry Type' : 'Type de Demande'}
                </label>
                <select
                  className="cofat-contact-form-control"
                  id="cofat-contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option value="">{language === 'en' ? 'Select inquiry type' : 'Sélectionnez le type de demande'}</option>
                  <option value="technical">{language === 'en' ? 'Technical Specifications' : 'Spécifications Techniques'}</option>
                  <option value="quotation">{language === 'en' ? 'Request for Quotation' : 'Demande de Devis'}</option>
                  <option value="partnership">{language === 'en' ? 'Partnership Inquiry' : 'Demande de Partenariat'}</option>
                  <option value="support">{language === 'en' ? 'Technical Support' : 'Support Technique'}</option>
                  <option value="other">{language === 'en' ? 'Other' : 'Autre'}</option>
                </select>
              </div>

              <div className="mb-4">
                <label htmlFor="cofat-contact-message" className="cofat-contact-form-label">
                  <FontAwesomeIcon icon={faCommentDots} className="cofat-contact-form-icon" />
                  {language === 'en' ? 'Project Details' : 'Détails du Projet'} *
                </label>
                <textarea
                  className={`cofat-contact-form-control ${errors.message ? 'is-invalid' : ''}`}
                  id="cofat-contact-message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={language === 'en'
                    ? 'Describe your project requirements, technical specifications, timeline, and any specific needs...'
                    : 'Décrivez vos besoins en termes de projet, spécifications techniques, délais et besoins particuliers...'}
                  required
                />
                {errors.message && <div className="cofat-contact-invalid-feedback d-block">{errors.message}</div>}
              </div>

              <div className="text-center mt-5">
                <motion.button 
                  type="submit" 
                  className="cofat-contact-btn-send"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isSubmitting ? (
                    <>
                      <span className="cofat-contact-spinner me-2" role="status" aria-hidden="true"></span>
                      {language === 'en' ? 'Processing...' : 'Traitement en cours...'}
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faPaperPlane} className="me-2" />
                      {language === 'en' ? 'Submit Inquiry' : 'Soumettre la Demande'}
                    </>
                  )}
                </motion.button>
                
                <p className="text-muted mt-3 small">
                  <FontAwesomeIcon icon={faClock} className="me-1" />
                  {language === 'en'
                    ? 'Response time: 24 hours for business inquiries'
                    : 'Temps de réponse: 24 heures pour les demandes professionnelles'}
                </p>
              </div>
            </form>
          </motion.div>
        </Container>
      </section>

      {/* Contact Info Section */}
      <section className="cofat-contact-info-section py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center mb-5"
          >
            <motion.h2 className="cofat-contact-section-title mb-3" variants={itemVariants}>
              {language === 'en' ? 'Direct Contact Channels' : 'Canaux de Contact Directs'}
            </motion.h2>
            
            <motion.p className="cofat-contact-section-subtitle" variants={itemVariants}>
              {language === 'en'
                ? 'Multiple ways to connect with our specialized teams'
                : 'Plusieurs moyens de contacter nos équipes spécialisées'}
            </motion.p>
          </motion.div>
          
          <Row className="g-4">
            {contactInfo.map((info, index) => (
              <Col key={index} lg={4} md={6}>
                <motion.div
                  variants={itemVariants}
                  className="cofat-contact-info-card"
                  whileHover={{ y: -10, transition: { duration: 0.2 } }}
                >
                  <div className="cofat-contact-info-icon">
                    <FontAwesomeIcon icon={info.icon} />
                  </div>
                  <h3>{info.title}</h3>
                  {info.link ? (
                    <a href={info.link} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                      {info.content.split('\n').map((line, i) => (
                        <p key={i} className="mb-1">{line}</p>
                      ))}
                    </a>
                  ) : (
                    <>
                      {info.content.split('\n').map((line, i) => (
                        <p key={i} className="mb-1">{line}</p>
                      ))}
                    </>
                  )}
                  <p className="small text-muted mt-2 mb-0">{info.description}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Map Section */}
      <section className="cofat-contact-map-section py-5">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="text-center mb-5"
          >
            <motion.h2 className="cofat-contact-section-title mb-3" variants={itemVariants}>
              {language === 'en' ? 'Visit Our Manufacturing Hub' : 'Visitez Notre Centre de Production'}
            </motion.h2>
            
            <motion.p className="cofat-contact-section-subtitle" variants={itemVariants}>
              {language === 'en'
                ? 'Strategically located in Tunisia\'s automotive corridor for optimal logistics'
                : 'Située stratégiquement dans le corridor automobile tunisien pour une logistique optimale'}
            </motion.p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="cofat-contact-map-container"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3290.293333333333!2d10.092466315682588!3d35.67646128018935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd5f5b5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sIndustrial+Zone+Sidi+Amor%2C+Kairouan%2C+Tunisia!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="COFAT Kairouan Manufacturing Facility"
            ></iframe>
          </motion.div>
          
          <Row className="mt-4 g-3 text-center">
            <Col md={4}>
              <div className="text-muted small">
                <strong>{language === 'en' ? 'Distance from Tunis-Carthage Airport:' : 'Distance de l\'aéroport Tunis-Carthage:'}</strong><br />
                {language === 'en' ? '150 km (2 hours drive)' : '150 km (2 heures de route)'}
              </div>
            </Col>
            <Col md={4}>
              <div className="text-muted small">
                <strong>{language === 'en' ? 'Nearest Port:' : 'Port le plus proche:'}</strong><br />
                {language === 'en' ? 'Sousse Port (80 km)' : 'Port de Sousse (80 km)'}
              </div>
            </Col>
            <Col md={4}>
              <div className="text-muted small">
                <strong>{language === 'en' ? 'Industrial Park:' : 'Parc Industriel:'}</strong><br />
                {language === 'en' ? 'Sidi Amor Industrial Zone' : 'Zone Industrielle Sidi Amor'}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Contact;