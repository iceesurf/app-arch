
import React, { useState } from 'react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../../firebase';
import '../../components/LoginModal.css'; // Reusing the new dark theme styles

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) {
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError("As senhas não coincidem.");
            return;
        }

        setIsLoading(true);
        try {
            const registerUser = httpsCallable(functions, 'registerUser');
            await registerUser({ email, password, displayName: name });
            alert("Usuário cadastrado com sucesso! Por favor, faça o login.");
            onSwitchToLogin(); // Switch to login modal on success
        } catch (err) {
            console.error("Erro ao cadastrar usuário:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button onClick={onClose} className="modal-close-button">X</button>
                <h2>Cadastro</h2>
                {error && <p className="error-message" aria-live="polite">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="registerName">Nome Completo</label>
                        <input 
                            type="text" 
                            id="registerName" 
                            required 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="registerEmail">Email</label>
                        <input 
                            type="email" 
                            id="registerEmail" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="registerPassword">Senha</label>
                        <input 
                            type="password" 
                            id="registerPassword" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirmar Senha</label>
                        <input 
                            type="password" 
                            id="confirmPassword" 
                            required 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="submit-button" disabled={isLoading}>
                        {isLoading ? <i className="fas fa-spinner fa-spin"></i> : 'Cadastrar'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegisterModal;
