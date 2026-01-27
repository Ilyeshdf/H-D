import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { SiGithub } from 'react-icons/si';
import { HiPhone, HiMail } from 'react-icons/hi';

export const Contact = () => {
    const [ref, isVisible] = useScrollAnimation();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            // Simulate form submission
            await new Promise((resolve) => setTimeout(resolve, 2000));

            setStatus({
                type: 'success',
                message: "Message sent successfully! I'll get back to you soon.",
            });
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                message: 'Failed to send message. Please try again.',
            });
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setStatus({ type: '', message: '' }), 5000);
        }
    };

    const socialLinks = [
        {
            name: 'GitHub',
            url: 'https://github.com/Ilyeshdf',
            icon: SiGithub,
            text: '@Ilyeshdf',
            color: '#181717'
        },
        {
            name: 'Phone',
            url: 'tel:+213775409966',
            icon: HiPhone,
            text: '+213 775 409 966',
            color: '#10b981'
        },
        {
            name: 'Email',
            url: 'mailto:haddefilyes5@gmail.com',
            icon: HiMail,
            text: 'haddefilyes5@gmail.com',
            color: '#3b82f6'
        },
    ];

    return (
        <section id="contact" ref={ref} className="py-20 md:py-32 bg-slate-900/30" aria-labelledby="contact-heading">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                >
                    <h2 id="contact-heading" className="text-4xl md:text-6xl font-black text-center mb-6 font-cinema tracking-[0.2em]">
                        <span className="gradient-text">Transmission</span>
                    </h2>

                    <p className="text-center text-slate-400 mb-20 max-w-2xl mx-auto font-tech tracking-widest uppercase text-sm font-medium">
                        Initiate communication channel
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={isVisible ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.2, duration: 1, ease: [0.23, 1, 0.32, 1] }}
                        >
                            <h3 className="text-2xl font-bold text-white mb-10 font-cinema tracking-widest">CONNECT</h3>

                            <div className="space-y-6">
                                {socialLinks.map((link, idx) => {
                                    const Icon = link.icon;
                                    return (
                                        <motion.a
                                            key={link.name}
                                            href={link.url}
                                            target={link.url.startsWith('http') ? '_blank' : undefined}
                                            rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                                            whileHover={{ x: 10, scale: 1.02 }}
                                            className="flex items-center gap-6 p-5 rounded-2xl glass-hover group focus:outline-none border border-white/5"
                                            aria-label={`Initialize ${link.name} Link`}
                                        >
                                            <div
                                                className="w-14 h-14 flex items-center justify-center rounded-xl transition-all duration-500 shadow-lg group-hover:scale-110"
                                                style={{ backgroundColor: `${link.color}15`, color: link.color, border: `1px solid ${link.color}30` }}
                                            >
                                                <Icon className="w-7 h-7" aria-hidden="true" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] text-slate-500 font-cinema tracking-[0.2em] uppercase mb-1">{link.name}</p>
                                                <p className="text-white group-hover:text-primary-400 transition-colors font-tech tracking-wider text-lg">
                                                    {link.text}
                                                </p>
                                            </div>
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={isVisible ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.4, duration: 1, ease: [0.23, 1, 0.32, 1] }}
                        >
                            <Card className="glass border-white/5 p-8">
                                <form onSubmit={handleSubmit} className="space-y-8" aria-label="Transmission Interface">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="block text-[10px] font-cinema tracking-[0.2em] uppercase text-slate-400 ml-1">
                                            IDENTIFIER
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 rounded-xl bg-slate-900/40 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 transition-all font-tech tracking-wider"
                                            placeholder="Your Name"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="email" className="block text-[10px] font-cinema tracking-[0.2em] uppercase text-slate-400 ml-1">
                                            COORDINATES
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 rounded-xl bg-slate-900/40 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 transition-all font-tech tracking-wider"
                                            placeholder="Your Email Address"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="block text-[10px] font-cinema tracking-[0.2em] uppercase text-slate-400 ml-1">
                                            MANIFESTO
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={4}
                                            className="w-full px-6 py-4 rounded-xl bg-slate-900/40 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 transition-all resize-none font-tech tracking-wider"
                                            placeholder="Tell me about your vision..."
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full font-cinema tracking-[0.3em] py-4 shadow-xl hover:shadow-primary-600/20"
                                        size="lg"
                                    >
                                        {isSubmitting ? 'TRANSMITTING...' : 'SEND SIGNAL'}
                                    </Button>

                                    <AnimatePresence>
                                        {status.message && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0 }}
                                                role="status"
                                                className={`p-4 rounded-xl font-tech tracking-wide text-sm text-center ${status.type === 'success'
                                                    ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                                                    : 'bg-red-500/10 border border-red-500/30 text-red-400'
                                                    }`}
                                            >
                                                {status.message}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </form>
                            </Card>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
