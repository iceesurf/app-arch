import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';
import api from '../services/api';
import ForgotPasswordModal from './ForgotPasswordModal';
import { useAuth } from '../contexts/AuthContext';

const LoginModal = ({ isOpen, onClose, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [firebaseError, setFirebaseError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const modalRef = useRef(null);
  const triggerRef = useRef(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement;
      modalRef.current?.focus();
    } else {
      triggerRef.current?.focus();
    }
  }, [isOpen]);
  
  const validate = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    }
    return newErrors;
  };
  
  useEffect(() => {
      setErrors(validate());
  }, [email, password]);


  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setIsLoading(true);
      setFirebaseError('');
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const idToken = await userCredential.user.getIdToken();
        await api.post('/session-login', { idToken });
        
        // Update auth context before redirecting
        login({ 
          uid: userCredential.user.uid, 
          email: userCredential.user.email, 
          displayName: userCredential.user.displayName 
        });

        onClose();
        navigate('/dashboard');
      } catch (error) {
        setFirebaseError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="modal-overlay" ref={modalRef} tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close-button">X</button>
        <h2 id="login-modal-title">Login</h2>
        {firebaseError && <p className="error-message" aria-live="polite">{firebaseError}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && email && <p className="error-message">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && password && <p className="error-message">{errors.password}</p>}
          </div>
          <button type="submit" className="submit-button" disabled={Object.keys(errors).length > 0 || isLoading}>
            {isLoading ? <i className="fas fa-spinner fa-spin"></i> : 'Login'}
          </button>
          <a href="#" className="forgot-password-link" onClick={() => setIsForgotPasswordOpen(true)}>Forgot Password?</a>
        </form>
      </div>
      <ForgotPasswordModal isOpen={isForgotPasswordOpen} onClose={() => setIsForgotPasswordOpen(false)} />
    </div>
  );
};

export default LoginModal;
