
import React from 'react';

const Services = () => {
    return (
        <section id="services" className="services">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Nossos Serviços</h2>
                    <p className="section-subtitle">Soluções completas para transformar seu negócio</p>
                </div>
                <div className="services-grid">
                    <div className="service-card">
                        <div className="service-icon">
                            <i className="fas fa-laptop-code"></i>
                        </div>
                        <h3>Desenvolvimento Web</h3>
                        <p>Sites e aplicações web modernas, responsivas e otimizadas para performance.</p>
                        <ul>
                            <li>React & Vue.js</li>
                            <li>Node.js & Python</li>
                            <li>Design Responsivo</li>
                        </ul>
                    </div>
                    <div className="service-card">
                        <div className="service-icon">
                            <i className="fas fa-mobile-alt"></i>
                        </div>
                        <h3>Apps Mobile</h3>
                        <p>Aplicativos nativos e híbridos para iOS e Android com experiência única.</p>
                        <ul>
                            <li>React Native</li>
                            <li>Flutter</li>
                            <li>UI/UX Design</li>
                        </ul>
                    </div>
                    <div className="service-card">
                        <div className="service-icon">
                            <i className="fas fa-robot"></i>
                        </div>
                        <h3>Inteligência Artificial</h3>
                        <p>Soluções de IA para automatizar processos e melhorar a experiência do cliente.</p>
                        <ul>
                            <li>Chatbots Inteligentes</li>
                            <li>Machine Learning</li>
                            <li>Análise de Dados</li>
                        </ul>
                    </div>
                    <div className="service-card">
                        <div className="service-icon">
                            <i className="fas fa-cloud"></i>
                        </div>
                        <h3>Cloud & DevOps</h3>
                        <p>Infraestrutura em nuvem escalável e processos de desenvolvimento otimizados.</p>
                        <ul>
                            <li>AWS & Google Cloud</li>
                            <li>Docker & Kubernetes</li>
                            <li>CI/CD Pipeline</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
