import React, { useState, useEffect, useRef } from 'react';
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import './LoginModal.css'; // Reusing styles

const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const modalRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement;
      modalRef.current?.focus();
    } else {
      triggerRef.current?.focus();
    }
  }, [isOpen]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage('');
    setError('');
    const auth = getAuth();
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Password reset email sent. Please check your inbox.');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay" ref={modalRef} tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="forgot-password-modal-title">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close-button">X</button>
        <h2 id="forgot-password-modal-title">Reset Password</h2>
        {message && <p className="success-message" aria-live="polite">{message}</p>}
        {error && <p className="error-message" aria-live="polite">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? <i className="fas fa-spinner fa-spin"></i> : 'Send Reset Email'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
