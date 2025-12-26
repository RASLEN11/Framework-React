import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DS_Logo from '../../assets/images/DSTeam1.png';
import './Footer.css';

const Footer = ({ isDarkTheme }) => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleLogoClick = () => {
    navigate('/');
  };

  const socialLinks = [
    { icon: 'fab fa-facebook-f', url: '#', name: 'Facebook' },
    { icon: 'fab fa-twitter', url: '#', name: 'Twitter' },
    { icon: 'fab fa-linkedin-in', url: '#', name: 'LinkedIn' },
    { icon: 'fab fa-instagram', url: '#', name: 'Instagram' },
    { icon: 'fab fa-github', url: '#', name: 'GitHub' },
  ];

  return (
    <footer className={`footer ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      <div className="footer-container">

        {/* === Top Section === */}
        <div className="footer-top">
          {/* Brand & Description */}
          <div className="footer-brand">
            <div className="footer-logo" onClick={handleLogoClick}>
              <i className="fas fa-credit-card logo-icon"></i>
              <span className="logo-text">Paiement</span>
            </div>
            <p className="footer-description">
              Solution de paiement sécurisée et innovante pour vos transactions en ligne. 
              Acceptez les paiements simplement et développez votre business.
            </p>

            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="social-link"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* === Footer Links === */}
          <div className="footer-links">
            {/* Solutions */}
            <div className="link-group">
              <h3 className="link-title">Solutions</h3>
              <ul className="link-list">
                <li><a href="#payment-links" className="footer-link"><i className="fas fa-link"></i> Liens de paiement</a></li>
                <li><a href="#online-payments" className="footer-link"><i className="fas fa-shopping-cart"></i> Paiements en ligne</a></li>
                <li><a href="#invoicing" className="footer-link"><i className="fas fa-file-invoice"></i> Facturation</a></li>
                <li><a href="#subscriptions" className="footer-link"><i className="fas fa-sync-alt"></i> Abonnements</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="link-group">
              <h3 className="link-title">Support</h3>
              <ul className="link-list">
                <li><a href="#help-center" className="footer-link"><i className="fas fa-question-circle"></i> Centre d'aide</a></li>
                <li><a href="#contact" className="footer-link"><i className="fas fa-headset"></i> Support technique</a></li>
                <li><a href="#developers" className="footer-link"><i className="fas fa-code"></i> Développeurs</a></li>
                <li><a href="#status" className="footer-link"><i className="fas fa-server"></i> Statut du service</a></li>
              </ul>
            </div>

            {/* Entreprise */}
            <div className="link-group">
              <h3 className="link-title">Entreprise</h3>
              <ul className="link-list">
                <li>
                  <a href="mailto:support@paiement.com" className="footer-link">
                    <i className="fas fa-envelope"></i> support@paiement.com
                  </a>
                </li>
                <li>
                  <a href="tel:+33123456789" className="footer-link">
                    <i className="fas fa-phone"></i> +33 1 23 45 67 89
                  </a>
                </li>
                <li>
                  <Link to="/careers" className="footer-link">
                    <i className="fas fa-briefcase"></i> Carrières
                  </Link>
                </li>
                <li>
                  <span className="footer-link">
                    <i className="fas fa-map-marker-alt"></i> Paris, France
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* === Bottom Section === */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            <div className="copyright-logo">
              <img
                src={DS_Logo}
                alt="DS Teams Logo"
                className="copyright-logo-image"
              />
            </div>
            <p className="copyright-text">
              © {currentYear} DS Teams. Tous droits réservés.
            </p>
          </div>

          <div className="footer-extra">
            <p className="made-with">
              Fait avec <i className="fas fa-heart heart-icon"></i> par l'équipe DS Teams
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
