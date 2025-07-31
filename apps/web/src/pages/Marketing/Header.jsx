
import React from 'react';
import logoNxtai from '../../assets/logo-nxtai.png';

const Header = ({ openModal }) => {
    return (
        <header className="header">
            <nav className="nav">
                <div className="nav-brand">
                    <img src={logoNxtai} alt="NXT.AI" className="logo" />
                </div>
                <div className="nav-menu">
                    <a href="#home" className="nav-link">Home</a>
                    <a href="#services" className="nav-link">Serviços</a>
                    <a href="#about" className="nav-link">Sobre</a>
                    <a href="#contact" className="nav-link">Contato</a>
                    <a href="http://127.0.0.1:5001/challenge-2024-417814/us-central1/web" className="btn-login">Login</a>
                    <button className="btn-register" onClick={() => openModal('registerModal')}>Cadastrar</button>
                </div>
                <div className="mobile-menu-toggle">
                    <i className="fas fa-bars"></i>
                </div>
            </nav>
        </header>
    );
};

export default Header;
