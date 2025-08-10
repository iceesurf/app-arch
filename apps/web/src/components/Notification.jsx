import React from 'react';
import './Notification.css';

const Notification = ({ message, type, onClose }) => {
  if (!message) {
    return null;
  }

  return (
    <div className={`notification ${type}`} role="alert" aria-live="assertive">
      <p>{message}</p>
      <button onClick={onClose} className="close-button">X</button>
    </div>
  );
};

export default Notification;
