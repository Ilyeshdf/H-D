import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active section based on scroll position
            const sections = ['home', 'about', 'skills', 'projects', 'contact'];
            const current = sections.find((section) => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({ top: elementPosition, behavior: 'smooth' });
        }
    };

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' },
    ];

    return (
        <>
            {/* Skip to main content link for accessibility */}
            <a
                href="#home"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-primary-500 focus:text-white focus:rounded-lg"
                onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('home');
                }}
            >
                Skip to main content
            </a>

            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'
                    }`}
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-center relative">
                        {/* Navigation Links - Centered */}
                        <div className="hidden md:flex items-center gap-2">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className={`px-6 py-2 rounded-none font-cinema text-[11px] tracking-[0.25em] uppercase transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-none relative group ${activeSection === item.id
                                        ? 'text-primary-400'
                                        : 'text-slate-400 hover:text-white'
                                        }`}
                                    aria-current={activeSection === item.id ? 'page' : undefined}
                                    aria-label={`Initialize ${item.label} Protocol`}
                                >
                                    {item.label}
                                    {/* Subtitle Underline Effect */}
                                    <motion.div
                                        className="absolute -bottom-1 left-0 right-0 h-[1px] bg-primary-500"
                                        initial={false}
                                        animate={{
                                            scaleX: activeSection === item.id ? 1 : 0,
                                            opacity: activeSection === item.id ? 1 : 0
                                        }}
                                        transition={{ duration: 0.5, ease: "circOut" }}
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Mobile Menu Button - Absolute Right */}
                        <button
                            className="md:hidden absolute right-0 p-2 text-white hover:bg-white/10 rounded-lg transition-colors focus:outline-none"
                            aria-label="Open mobile menu"
                            aria-expanded="false"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </motion.nav>
        </>
    );
};
