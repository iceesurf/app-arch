
import React from 'react';

const RegisterModal = ({ modal, closeModal, switchModal }) => {
    if (modal !== 'registerModal') {
        return null;
    }

    return (
        <div id="registerModal" className="modal" style={{ display: 'block' }}>
            <div className="modal-content">
                <div className="modal-header">
                    <h3>Cadastro</h3>
                    <span className="close" onClick={closeModal}>&times;</span>
                </div>
                <form className="modal-form" id="registerForm">
                    <div className="form-group">
                        <input type="text" id="registerName" placeholder="Nome Completo" required />
                    </div>
                    <div className="form-group">
                        <input type="email" id="registerEmail" placeholder="Email" required />
                    </div>
                    <div className="form-group">
                        <input type="password" id="registerPassword" placeholder="Senha" required />
                    </div>
                    <div className="form-group">
                        <input type="password" id="confirmPassword" placeholder="Confirmar Senha" required />
                    </div>
                    <button type="submit" className="btn-modal">Cadastrar</button>
                </form>
            </div>
        </div>
    );
};

export default RegisterModal;
