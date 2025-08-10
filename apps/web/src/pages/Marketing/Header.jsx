
import React from 'react';
import { useNavigate } from 'react-router-dom';
import logoNxtai from '../../assets/logo-nxtai.png';
import { useAuth } from '../../contexts/AuthContext';

const Header = ({ openLoginModal, openRegisterModal }) => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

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
                    {isAuthenticated ? (
                        <button className="btn-register" onClick={() => navigate('/dashboard')}>Dashboard</button>
                    ) : (
                        <>
                            <button className="btn-login" onClick={openLoginModal}>Login</button>
                            <button className="btn-register" onClick={openRegisterModal}>Cadastrar</button>
                        </>
                    )}
                </div>
                <div className="mobile-menu-toggle">
                    <i className="fas fa-bars"></i>
                </div>
            </nav>
        </header>
    );
};

export default Header;
