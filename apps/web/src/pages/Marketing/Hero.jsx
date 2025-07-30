
import React from 'react';

const Hero = ({ openModal }) => {
    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="hero">
            <div className="hero-content">
                <div className="hero-text">
                    <h1 className="hero-title">
                        Sistemas <span className="gradient-text">Sob Medida</span><br />
                        para sua Empresa
                    </h1>
                    <p className="hero-subtitle">
                        Desenvolvemos soluções tecnológicas personalizadas que transformam
                        ideias em realidade digital. Sua empresa merece um sistema único.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary" onClick={() => openModal('contactModal')}>
                            <i className="fas fa-rocket"></i>
                            Começar Projeto
                        </button>
                        <button className="btn-secondary" onClick={() => scrollToSection('services')}>
                            <i className="fas fa-play"></i>
                            Ver Serviços
                        </button>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="floating-card card-1">
                        <i className="fas fa-code"></i>
                        <span>Desenvolvimento</span>
                    </div>
                    <div className="floating-card card-2">
                        <i className="fas fa-mobile-alt"></i>
                        <span>Mobile</span>
                    </div>
                    <div className="floating-card card-3">
                        <i className="fas fa-cloud"></i>
                        <span>Cloud</span>
                    </div>
                    <div className="floating-card card-4">
                        <i className="fas fa-robot"></i>
                        <span>IA</span>
                    </div>
                </div>
            </div>
            <div className="hero-bg">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>
        </section>
    );
};

export default Hero;
