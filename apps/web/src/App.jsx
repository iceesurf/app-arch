import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MarketingPage from './pages/Marketing/App';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './contexts/AuthContext';
import Notification from './components/Notification';
import Dashboard from './pages/Dashboard/Dashboard';

function App() {
    const { notification, closeNotification } = useAuth();
    return (
        <Router>
            <Notification 
                message={notification.message} 
                type={notification.type} 
                onClose={closeNotification} 
            />
            <Routes>
                <Route path="/" element={<MarketingPage />} />
                <Route path="/dashboard" element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
