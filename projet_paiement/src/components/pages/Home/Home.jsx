import React from 'react';
import './Home.css';

const Home = ({ user, isDarkTheme }) => {
  const features = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Sécurité des Transactions',
      description: 'Toutes vos transactions sont cryptées et sécurisées selon les normes bancaires internationales'
    },
    {
      icon: 'fas fa-credit-card',
      title: 'Paiements Multiples',
      description: 'Acceptez les cartes bancaires, virements et autres moyens de paiement sécurisés'
    },
    {
      icon: 'fas fa-file-invoice',
      title: 'Gestion des Mémoires',
      description: 'Générez et gérez automatiquement vos mémoires de règlement et documents financiers'
    }
  ];

  return (
    <div className={`home-page ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <i className="fas fa-credit-card"></i>
              Solution de Paiement Professionnelle
            </div>
            <h1 className="hero-title">
              Votre Partenaire <span className="highlight">Paiement</span>
            </h1>
            <p className="hero-description">
              Simplifiez la gestion de vos transactions financières avec notre plateforme 
              sécurisée. Générez des mémoires de règlement, suivez les paiements et 
              automatisez votre comptabilité en toute confiance.
            </p>
            
            {user ? (
              <div className="user-welcome">
                <div className="user-avatar">
                  <i className="fas fa-user-tie"></i>
                </div>
                <div className="user-info">
                  <h3>Bienvenue, {user.fullName || user.email} !</h3>
                  <p>Votre espace de gestion des paiements est sécurisé</p>
                </div>
              </div>
            ) : (
              <div className="hero-cta">
                <p>Connectez-vous pour accéder à votre tableau de bord de paiement</p>
              </div>
            )}

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Sécurisé</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24h/24</div>
                <div className="stat-label">Disponible</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">0 Frais</div>
                <div className="stat-label">Cachés</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-container">
              <div className="floating-card card-1">
                <i className="fas fa-file-invoice-dollar"></i>
                <span>Mémoires</span>
              </div>
              <div className="floating-card card-2">
                <i className="fas fa-chart-line"></i>
                <span>Suivi</span>
              </div>
              <div className="floating-card card-3">
                <i className="fas fa-lock"></i>
                <span>Sécurisé</span>
              </div>
              <div className="main-visual">
                <i className="fas fa-money-check-alt"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Nos Services de Paiement</h2>
            <p>Des solutions complètes pour votre gestion financière</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Prêt à Optimiser Vos Paiements ?</h2>
            <p>Rejoignez les professionnels qui nous font confiance</p>
            <div className="cta-buttons">
              <button className="btn btn-primary">
                <i className="fas fa-rocket"></i>
                Démarrer Maintenant
              </button>
              <button className="btn btn-secondary">
                <i className="fas fa-file-contract"></i>
                Voir les Tarifs
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;