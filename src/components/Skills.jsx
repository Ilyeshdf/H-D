import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { TechLogo } from './ui/TechLogo';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const skillCategories = [
    {
        title: 'Frontend & Web',
        skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
        gradient: 'from-primary-600 to-primary-700',
    },
    {
        title: 'Flutter',
        skills: ['Flutter', 'Dart', 'Mobile Apps', 'Firebase'],
        gradient: 'from-secondary-600 to-secondary-700',
    },
    {
        title: 'Backend & Cloud',
        skills: ['Node.js', 'Supabase', 'Firebase'],
        gradient: 'from-accent-600 to-accent-700',
    },
    {
        title: 'UI/UX Design',
        skills: ['Figma'],
        gradient: 'from-violet-600 to-purple-700',
    },
];

export const Skills = () => {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <section id="skills" ref={ref} className="py-20 md:py-32 bg-slate-900/30" aria-labelledby="skills-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 id="skills-heading" className="text-4xl md:text-6xl font-black text-center mb-6 font-cinema tracking-[0.2em]">
                        <span className="gradient-text">Mastery</span>
                    </h2>
                    <p className="text-center text-slate-400 mb-20 max-w-2xl mx-auto font-tech tracking-widest uppercase text-sm font-medium">
                        Technologies sculpted into digital reality
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {skillCategories.map((category, idx) => (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                            >
                                <Card className="h-full glass hover:bg-slate-900/60 transition-colors duration-500 border-white/5">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className={`w-2 h-8 bg-gradient-to-b ${category.gradient} rounded-full`} />
                                        <h3 className="text-xl font-bold text-white font-cinema tracking-wider">{category.title}</h3>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                                        {category.skills.map((skill, skillIdx) => (
                                            <motion.div
                                                key={skill}
                                                whileHover={{ scale: 1.1, y: -5 }}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                                                transition={{
                                                    initial: { duration: 0.4 },
                                                    whileHover: { duration: 0.3, ease: 'easeOut' }
                                                }}
                                            >
                                                <TechLogo name={skill} size={50} className="filter grayscale hover:grayscale-0 transition-all duration-500" />
                                            </motion.div>
                                        ))}
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Additional Skills Badge */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isVisible ? { opacity: 1 } : {}}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="mt-16 text-center"
                    >
                        <p className="text-slate-500 italic font-tech tracking-widest uppercase text-xs">
                            Continuous Evolution • Endless Learning • Boundless Innovation
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
