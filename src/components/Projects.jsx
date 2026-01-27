import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { TechLogo } from './ui/TechLogo';
import { useGitHub } from '../hooks/useGitHub';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export const Projects = () => {
    const { projects, loading, error } = useGitHub('Ilyeshdf', 6);
    const [ref, isVisible] = useScrollAnimation();
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedProject]);

    if (error) {
        return (
            <section id="projects" className="py-20 md:py-32" aria-labelledby="projects-heading">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center text-red-400" role="alert">
                        Failed to load projects. Please try again later.
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="projects" ref={ref} className="py-20 md:py-32" aria-labelledby="projects-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 id="projects-heading" className="text-4xl md:text-6xl font-black text-center mb-6 font-cinema tracking-[0.2em]">
                        <span className="gradient-text">Archive</span>
                    </h2>
                    <p className="text-center text-slate-400 mb-20 max-w-2xl mx-auto font-tech tracking-widest uppercase text-sm font-medium">
                        Cinematic exhibits of technical exploration
                    </p>

                    {loading ? (
                        <div className="flex justify-center items-center min-h-[400px]" role="status" aria-live="polite">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="w-16 h-16 border-2 border-primary-500 border-t-transparent rounded-full"
                            />
                            <span className="sr-only">Accessing Archives...</span>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {projects.map((project, idx) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                                    transition={{
                                        delay: idx * 0.1,
                                        type: 'spring',
                                        stiffness: 100,
                                        damping: 20,
                                        mass: 1
                                    }}
                                >
                                    <Card className="h-full flex flex-col group overflow-hidden glass border-white/5 hover:border-primary-500/30 transition-all duration-700">
                                        {/* Project Preview */}
                                        <div className="relative h-56 mb-6 rounded-xl overflow-hidden bg-slate-900 shadow-inner">
                                            {/* Scanning Line overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/10 to-transparent h-20 -translate-y-full group-hover:animate-scan z-20 pointer-events-none" />

                                            {project.image ? (
                                                <img
                                                    src={project.image}
                                                    alt={`${project.name} output`}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-slate-900">
                                                    <div className="text-4xl font-bold font-cinema opacity-20 group-hover:opacity-40 transition-opacity">
                                                        {project.name.substring(0, 2).toUpperCase()}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Tech Badge Overlay */}
                                            {project.language && (
                                                <div className="absolute top-4 right-4 z-30">
                                                    <TechLogo name={project.language} size={28} showLabel={false} />
                                                </div>
                                            )}
                                        </div>

                                        {/* Project Info */}
                                        <div className="flex-1 flex flex-col px-2">
                                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors font-cinema tracking-wider">
                                                {project.name}
                                            </h3>

                                            <p className="text-sm text-slate-400 mb-6 line-clamp-2 flex-1 font-tech font-light tracking-wide">
                                                {project.description || 'A technical exploration pushing boundaries.'}
                                            </p>

                                            {/* Action Button */}
                                            <motion.a
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                href={project.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full py-3 rounded-xl bg-slate-900/50 border border-primary-500/30 text-primary-400 hover:bg-primary-500/10 transition-all text-center font-cinema text-xs tracking-[0.2em] focus:outline-none focus:ring-1 focus:ring-primary-500"
                                                aria-label={`Decipher ${project.name} archives`}
                                            >
                                                OPEN SOURCE
                                            </motion.a>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* View More on GitHub */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isVisible ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="mt-12 text-center"
                    >
                        <a
                            href="https://github.com/Ilyeshdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-slate-700 text-slate-300 hover:border-primary-500 hover:text-primary-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                            aria-label="View more projects on GitHub"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                            View More on GitHub
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
