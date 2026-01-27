import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Button } from './ui/Button';

export const Hero = () => {
    const [showPrompt, setShowPrompt] = useState(true);
    const [entered, setEntered] = useState(false);

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === 'Enter' && !entered) {
                setEntered(true);
                setShowPrompt(false);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [entered]);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({ top: elementPosition, behavior: 'smooth' });
        }
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            role="banner"
        >
            {/* Scanline Effect */}
            <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.15) 1px, transparent 1px, transparent 2px)',
                }}
                aria-hidden="true"
            />

            {/* Animated Glow Effect */}
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                    className="w-96 h-96 md:w-[800px] md:h-[800px] bg-gradient-radial from-primary-600/30 via-secondary-600/20 to-transparent rounded-full blur-3xl"
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Main Logo with Glitch Effect */}
                <motion.div
                    initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
                >
                    <h1 className="relative text-[clamp(5rem,15vw,12rem)] font-black mb-6 font-cinema tracking-tighter">
                        <motion.span
                            className="gradient-text inline-block"
                            animate={{
                                textShadow: [
                                    '0 0 20px rgba(138, 43, 226, 0.5)',
                                    '0 0 40px rgba(138, 43, 226, 0.8), 0 0 60px rgba(34, 211, 238, 0.6)',
                                    '0 0 20px rgba(138, 43, 226, 0.5)',
                                ],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            H∆D
                        </motion.span>
                    </h1>
                </motion.div>

                {/* Tagline with Cinematic Reveal */}
                <motion.p
                    initial={{ opacity: 0, letterSpacing: '0.1em' }}
                    animate={{ opacity: 1, letterSpacing: '0.3em' }}
                    transition={{ delay: 0.8, duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
                    className="text-xl md:text-3xl text-slate-300 font-medium uppercase mb-4 font-cinema"
                >
                    Creative Developer & Visual Engineer
                </motion.p>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 1, ease: 'easeOut' }}
                    className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-tech"
                >
                    Transforming ideas into elegant digital experiences through innovative development
                    and thoughtful design. Let's build something extraordinary together.
                </motion.p>

                {/* Press Enter Prompt */}
                <AnimatePresence>
                    {showPrompt && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, scale: 1.1, filter: 'blur(5px)' }}
                            transition={{ duration: 0.5 }}
                            className="mb-8"
                        >
                            <motion.button
                                onClick={() => {
                                    setEntered(true);
                                    setShowPrompt(false);
                                }}
                                animate={{
                                    opacity: [0.4, 1, 0.4],
                                    boxShadow: ['0 0 10px rgba(138, 43, 226, 0)', '0 0 20px rgba(138, 43, 226, 0.5)', '0 0 10px rgba(138, 43, 226, 0)']
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="px-8 py-3 border border-primary-500/50 text-primary-400 rounded-full hover:bg-primary-500/20 transition-all font-cinema text-xs tracking-widest focus:outline-none focus:ring-2 focus:ring-primary-500 ring-offset-slate-900 bg-slate-900/40 backdrop-blur-sm"
                                aria-label="Press Enter or click to start the experience"
                            >
                                [ START EXPERIENCE ]
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* CTA Buttons */}
                <AnimatePresence>
                    {entered && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
                        >
                            <Button
                                onClick={() => scrollToSection('projects')}
                                size="lg"
                                className="font-cinema tracking-widest text-sm"
                                aria-label="View my projects"
                            >
                                EXPLORE WORK
                            </Button>
                            <Button
                                onClick={() => scrollToSection('contact')}
                                variant="ghost"
                                size="lg"
                                className="font-cinema tracking-widest text-sm border border-white/10"
                                aria-label="Contact me"
                            >
                                GET IN TOUCH
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: entered ? 1 : 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
                >
                    <motion.button
                        onClick={() => scrollToSection('about')}
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="flex flex-col items-center gap-2 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg p-2"
                        aria-label="Scroll to about section"
                    >
                        <div className="flex flex-col gap-1">
                            <span className="w-0.5 h-4 bg-gradient-to-b from-primary-500 to-transparent rounded-full" aria-hidden="true" />
                            <span className="w-0.5 h-4 bg-gradient-to-b from-secondary-500 to-transparent rounded-full animation-delay-200" aria-hidden

                                ="true" />
                            <span className="w-0.5 h-4 bg-gradient-to-b from-accent-500 to-transparent rounded-full animation-delay-400" aria-hidden="true" />
                        </div>
                        <span className="text-xs text-slate-400 uppercase tracking-wider group-hover:text-primary-400 transition-colors font-mono">
                            Scroll to explore
                        </span>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};
