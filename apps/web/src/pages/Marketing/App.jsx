
import React, { useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import Services from './Services';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';
import LoginModal from '../../components/LoginModal';
import RegisterModal from './RegisterModal';

function App() {
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

    const switchToLogin = () => {
        setIsRegisterModalOpen(false);
        setIsLoginModalOpen(true);
    };

    return (
        <div>
            <Header 
                openLoginModal={() => setIsLoginModalOpen(true)} 
                openRegisterModal={() => setIsRegisterModalOpen(true)} 
            />
            <Hero />
            <Services />
            <About />
            <Contact />
            <Footer />
            <LoginModal 
                isOpen={isLoginModalOpen} 
                onClose={() => setIsLoginModalOpen(false)} 
            />
            <RegisterModal 
                isOpen={isRegisterModalOpen} 
                onClose={() => setIsRegisterModalOpen(false)}
                onSwitchToLogin={switchToLogin}
            />
        </div>
    );
}

export default App;
