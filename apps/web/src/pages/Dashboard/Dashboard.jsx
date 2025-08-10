import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 className="sidebar-title">Dashboard</h2>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <i className="fas fa-home"></i>
            <span>Início</span>
          </a>
          <a href="#" className="nav-item">
            <i className="fas fa-user"></i>
            <span>Perfil</span>
          </a>
          <a href="#" className="nav-item">
            <i className="fas fa-cog"></i>
            <span>Configurações</span>
          </a>
        </nav>
      </aside>
      <main className="main-content">
        <header className="main-header">
          <h1>Bem-vindo ao seu Dashboard</h1>
          <button onClick={handleLogout} className="btn-logout">
            <i className="fas fa-sign-out-alt"></i>
            <span>Sair</span>
          </button>
        </header>
        <div className="content-area">
          <p>Aqui você encontrará as informações e ferramentas para gerenciar sua conta.</p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
