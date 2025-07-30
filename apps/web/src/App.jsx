import React, { useState, useEffect } from 'react';
import Header from './pages/Marketing/Header';
import Hero from './pages/Marketing/Hero';
import Services from './pages/Marketing/Services';
import About from './pages/Marketing/About';
import Contact from './pages/Marketing/Contact';
import Footer from './pages/Marketing/Footer';
import RegisterModal from './pages/Marketing/RegisterModal';
import ContactModal from './pages/Marketing/ContactModal';
import './pages/Marketing/style.css';

function App() {
    const [modal, setModal] = useState(null);

    const openModal = (modalId) => setModal(modalId);
    const closeModal = () => setModal(null);
    const switchModal = (fromModalId, toModalId) => {
        closeModal();
        openModal(toModalId);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (event.target.classList.contains('modal')) {
                closeModal();
            }
        };

        window.addEventListener('click', handleClickOutside);

        return () => {
            window.removeEventListener('click', handleClickOutside);
        };
    }, []);

    return (
        <div>
            <Header openModal={openModal} />
            <Hero openModal={openModal} />
            <Services />
            <About />
            <Contact />
            <Footer />
            <RegisterModal modal={modal} closeModal={closeModal} switchModal={switchModal} />
            <ContactModal modal={modal} closeModal={closeModal} />
        </div>
    );
}

export default App;
