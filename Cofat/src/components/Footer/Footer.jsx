import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaFacebookF, 
  FaLinkedinIn, 
  FaInstagram, 
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaFax,
  FaMapMarkerAlt,
  FaClock,
  FaCertificate,
  FaIndustry,
  FaMapMarker,
  FaUserTie
} from 'react-icons/fa';
import { 
  faEnvelopeOpenText,
  faLink,
  faShareAlt,
  faHome,
  faInfoCircle,
  faChartBar,
  faWrench,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import logoImageLight from '../../Images/LogoCofatLight.png';
import logoImageDark from '../../Images/LogoCofatDark.png';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { theme } = useTheme();
  const { language, translations } = useLanguage();

  // Select logo based on theme
  const logoImage = theme === 'light' ? logoImageLight : logoImageDark;

  // Get current translations
  const t = translations[language] || translations['en'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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

  // Navigation links - consistent with Header
  const navLinks = [
    { name: t.home, path: '/', icon: <FontAwesomeIcon icon={faHome} /> },
    { name: t.about, path: '/about', icon: <FontAwesomeIcon icon={faInfoCircle} /> },
    { name: t.services, path: '/services', icon: <FontAwesomeIcon icon={faWrench} /> },
    { name: t.products || 'Products', path: '/products', icon: <FaIndustry /> },
    { name: t.stats, path: '/stats', icon: <FontAwesomeIcon icon={faChartBar} /> },
    { name: t.careers || 'Careers', path: '/careers', icon: <FaUserTie /> },
    { name: t.locations || 'Locations', path: '/locations', icon: <FaMapMarker /> },
    { name: t.contact, path: '/contact', icon: <FontAwesomeIcon icon={faEnvelopeOpenText} /> },
  ];

  // Resource links removed since they were unused

  const socialLinks = [
    { 
      name: 'Facebook', 
      icon: <FaFacebookF />, 
      url: 'https://www.facebook.com/CofatGroupe/',
      ariaLabel: 'Visit COFAT Facebook page'
    },
    { 
      name: 'LinkedIn', 
      icon: <FaLinkedinIn />, 
      url: 'https://www.linkedin.com/company/cofat-group/',
      ariaLabel: 'Visit COFAT LinkedIn page'
    },
    { 
      name: 'Instagram', 
      icon: <FaInstagram />, 
      url: 'https://www.instagram.com/cofatgroup/',
      ariaLabel: 'Visit COFAT Instagram page'
    },
    { 
      name: 'YouTube', 
      icon: <FaYoutube />, 
      url: 'https://www.youtube.com/results?search_query=cofat+tunisie',
      ariaLabel: 'Visit COFAT YouTube channel'
    },
  ];

  const contactInfo = [
    { 
      icon: <FaEnvelope />, 
      content: <a href="mailto:contact@cofat.com.tn" className="cofat-footer-contact-link">contact@cofat.com.tn</a> 
    },
    { 
      icon: <FaPhoneAlt />, 
      content: <a href="tel:+21677412700" className="cofat-footer-contact-link">+216 77 412 700</a> 
    },
    { 
      icon: <FaFax />, 
      content: <a href="tel:+21677412701" className="cofat-footer-contact-link">+216 77 412 701</a> 
    },
    { 
      icon: <FaMapMarkerAlt />, 
      content: <span className="cofat-footer-contact-text">Industrial Zone, Kairouan 3100, Tunisia</span> 
    },
    { 
      icon: <FaClock />, 
      content: (
        <div className="cofat-footer-contact-text">
          <span className="cofat-hours-label">{t.hours}:</span>
          <span className="cofat-hours-detail">Mon-Fri: 8:00 AM - 5:00 PM</span>
        </div>
      )
    },
  ];

  // Description text based on language
  const descriptionText = {
    en: 'Leading manufacturer of automotive wiring harnesses and electromechanical assemblies. Providing high-quality solutions to the global automotive industry since 2005.',
    fr: 'Fabricant leader de faisceaux de câblage automobile et d\'assemblages électromécaniques. Fournissant des solutions de haute qualité à l\'industrie automobile mondiale depuis 2005.'
  };

  // Copyright text based on language
  const copyrightText = {
    en: `© ${currentYear} COFAT KAIROUAN - Automotive Wiring Solutions. All rights reserved.`,
    fr: `© ${currentYear} COFAT KAIROUAN - Solutions de Câblage Automobile. Tous droits réservés.`
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
      className={`cofat-footer ${theme === 'light' ? 'footer-light' : 'footer-dark'}`}
      aria-label="Website footer"
    >
      <div className="cofat-footer-container">
        <div className="cofat-footer-grid">
          
          {/* Brand Section */}
          <motion.div className="cofat-footer-brand" variants={itemVariants}>
            <motion.div 
              className="cofat-footer-brand-content"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Link to="/" className="cofat-footer-logo-link">
                <div className="cofat-footer-logo">
                  <img 
                    src={logoImage} 
                    alt="COFAT Logo" 
                    className="cofat-footer-logo-icon" 
                    key={theme} // Force re-render on theme change
                  />
                  <div className="cofat-footer-logo-text">
                    <h3 className="cofat-footer-title-main">COFAT</h3>
                    <p className="cofat-footer-title-sub">KAIROUAN</p>
                    <p className="cofat-footer-tagline">Automotive Wiring Solutions</p>
                  </div>
                </div>
              </Link>
              <p className="cofat-footer-description">
                {descriptionText[language] || descriptionText.en}
              </p>
            </motion.div>
            
            <div className="cofat-footer-social">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cofat-footer-social-link"
                  aria-label={social.ariaLabel}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 400,
                    damping: 15
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            <motion.div 
              className="cofat-footer-quality-badge"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              <FaCertificate className="quality-badge-icon" />
              <span>IATF 16949 Certified</span>
            </motion.div>
          </motion.div>

          {/* Quick Links Section */}
          <motion.div className="cofat-footer-section" variants={itemVariants}>
            <h4 className="cofat-footer-heading">
              <FontAwesomeIcon icon={faLink} className="cofat-footer-heading-icon" />
              {t.quickLinks || 'Quick Links'}
            </h4>
            <ul className="cofat-footer-links-list">
              {navLinks.slice(0, 4).map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 5 }}
                >
                  <Link to={link.path} className="cofat-footer-link">
                    {link.icon}
                    <span>{link.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resources Section */}
          <motion.div className="cofat-footer-section" variants={itemVariants}>
            <h4 className="cofat-footer-heading">
              <FontAwesomeIcon icon={faShareAlt} className="cofat-footer-heading-icon" />
              {t.resources || 'Resources'}
            </h4>
            <ul className="cofat-footer-links-list">
              {navLinks.slice(4).map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 5 }}
                >
                  <Link to={link.path} className="cofat-footer-link">
                    {link.icon}
                    <span>{link.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Section */}
          <motion.div className="cofat-footer-section" variants={itemVariants}>
            <h4 className="cofat-footer-heading">
              <FontAwesomeIcon icon={faEnvelopeOpenText} className="cofat-footer-heading-icon" />
              {t.contact}
            </h4>
            <ul className="cofat-footer-contact-list">
              {contactInfo.map((item, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="cofat-footer-contact-item"
                >
                  <span className="cofat-footer-contact-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div className="cofat-footer-contact-content">
                    {item.content}
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Copyright Section */}
        <motion.div 
          className="cofat-footer-copyright"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p className="cofat-footer-copyright-text">
            {copyrightText[language] || copyrightText.en}
          </p>
          <p className="cofat-footer-developer">
            {t.developedBy}{' '}
            <strong>
              <a 
                href="https://www.instagram.com/raslen.11" 
                target="_blank" 
                rel="noopener noreferrer"
                className="cofat-footer-developer-link"
              >
                RASLEN11
              </a>
            </strong> – 
            <a href="mailto:rkalboussi15@gmail.com" className="cofat-footer-developer-link"> rkalboussi15@gmail.com</a> |
            <a href="tel:+00000000" className="cofat-footer-developer-link"> +216 58 620 170</a>
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;