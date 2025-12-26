import React from 'react';
import { Link } from 'react-router-dom';
import './Error.css';

const Error = ({ isDarkTheme }) => {
  return (
    <div className={`error-page ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      {/* Hero Section */}
      <section className="error-hero-section">
        <div className="error-hero-container">
          <div className="error-hero-content">
            <div className="error-hero-badge">
              <i className="fas fa-exclamation-triangle"></i>
              Erreur 404
            </div>
            <h1 className="error-hero-title">
              Page <span className="error-highlight">Introuvable</span>
            </h1>
            <p className="error-hero-description">
              Désolé, la page que vous recherchez n'existe pas ou a été déplacée. 
              Vous pouvez retourner à l'accueil ou explorer nos services de paiement sécurisés.
            </p>

            <div className="error-hero-stats">
              <div className="error-stat-item">
                <div className="error-stat-number">404</div>
                <div className="error-stat-label">Erreur</div>
              </div>
            </div>

            <div className="error-actions">
              <Link to="/" className="error-btn error-btn-primary">
                <i className="fas fa-home"></i>
                Retour à l'Accueil
              </Link>
            </div>
          </div>

          <div className="error-hero-visual">
            <div className="error-visual-container">
              <div className="error-floating-card error-card-1">
                <i className="fas fa-search"></i>
                <span>Recherche</span>
              </div>
              <div className="error-floating-card error-card-2">
                <i className="fas fa-route"></i>
                <span>Navigation</span>
              </div>
              <div className="error-floating-card error-card-3">
                <i className="fas fa-question-circle"></i>
                <span>Aide</span>
              </div>
              <div className="error-main-visual">
                <i className="fas fa-map-signs"></i>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Error;