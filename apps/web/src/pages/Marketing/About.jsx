
import React from 'react';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text">
                        <h2 className="section-title">Por que escolher a NXT.AI?</h2>
                        <p>Somos uma empresa de tecnologia especializada em criar soluções sob medida para empresas que buscam inovação e resultados excepcionais.</p>
                        <div className="features">
                            <div className="feature">
                                <i className="fas fa-check-circle"></i>
                                <span>Desenvolvimento Ágil</span>
                            </div>
                            <div className="feature">
                                <i className="fas fa-check-circle"></i>
                                <span>Suporte 24/7</span>
                            </div>
                            <div className="feature">
                                <i className="fas fa-check-circle"></i>
                                <span>Tecnologias Modernas</span>
                            </div>
                            <div className="feature">
                                <i className="fas fa-check-circle"></i>
                                <span>Preços Competitivos</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-stats">
                        <div className="stat">
                            <div className="stat-number">100+</div>
                            <div className="stat-label">Projetos Entregues</div>
                        </div>
                        <div className="stat">
                            <div className="stat-number">50+</div>
                            <div className="stat-label">Clientes Satisfeitos</div>
                        </div>
                        <div className="stat">
                            <div className="stat-number">5+</div>
                            <div className="stat-label">Anos de Experiência</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
