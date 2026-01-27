import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export const About = () => {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <section id="about" ref={ref} className="py-20 md:py-32">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-center mb-20 font-cinema tracking-[0.2em]">
                        <span className="gradient-text">About Me</span>
                    </h2>

                    <div className="flex flex-col items-center gap-16">
                        {/* Profile Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.2, duration: 1, ease: [0.23, 1, 0.32, 1] }}
                            className="relative group cursor-none"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-primary-600 via-secondary-500 to-accent-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-60 transition duration-500 animate-pulse" />
                            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl glass">
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                                    src="/profile.png"
                                    alt="Haddef Med Ilyes"
                                    className="w-64 h-64 md:w-80 md:h-80 object-cover"
                                />
                            </div>
                        </motion.div>

                        {/* Description */}
                        <motion.div
                            initial={{ opacity: 0, filter: 'blur(5px)' }}
                            animate={isVisible ? { opacity: 1, filter: 'blur(0px)' } : {}}
                            transition={{ delay: 0.4, duration: 1 }}
                            className="text-center max-w-4xl"
                        >
                            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-12 font-tech font-light">
                                I'm <span className="text-primary-400 font-bold font-cinema tracking-widest text-base">Haddef Med Ilyes</span>,
                                a creative visionary and technical architect dedicated to the intersection of aesthetic beauty and functional perfection.
                                My journey is driven by a relentless pursuit of excellence in digital storytelling, where every line of code
                                serves as a brushstroke in a larger cinematic experience. I specialize in building immersive environments
                                that bridge the gap between imagination and reality.
                            </p>

                            <Button
                                as="a"
                                href="/cv.pdf"
                                download
                                variant="primary"
                                size="lg"
                                className="font-cinema tracking-widest"
                            >
                                DOWNLOAD DOSSIER
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
