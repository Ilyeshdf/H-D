import { motion } from 'framer-motion';

export const Card = ({
    children,
    className = '',
    hoverable = true,
    ...props
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            whileHover={hoverable ? {
                y: -8,
                boxShadow: '0 20px 60px rgba(139, 92, 246, 0.3)'
            } : {}}
            className={`glass rounded-2xl p-6 transition-all duration-300 ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};
