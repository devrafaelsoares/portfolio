import type { Variants } from 'framer-motion';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
    children: ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
};

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function Index({ children, delay = 0, duration = 0.32, className }: Props) {
    const reduce = useReducedMotion();

    const variants: Variants = {
        hidden: { opacity: 0, y: reduce ? 0 : 10 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <motion.div
            className={className ? `reveal-component ${className}` : 'reveal-component'}
            variants={variants}
            initial='hidden'
            whileInView='visible'
            transition={{
                duration: reduce ? 0.15 : duration,
                delay: reduce ? 0 : delay,
                ease: EASE_OUT,
            }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
            {children}
        </motion.div>
    );
}
