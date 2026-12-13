import type { ReactElement, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '@/components/util/Reveal';
import SectionHeader from '@/components/SectionHeader';

type Props = {
    id: string;
    index: string;
    title: string;
    className?: string;
    children: ReactNode;
};

/**
 * Page section: a hairline that draws in from the left, the numbered
 * heading in the left rail and the content on the right.
 */
export default function Section({ id, index, title, className, children }: Props): ReactElement {
    const reduce = useReducedMotion();
    const titleId = `${id}-title`;

    return (
        <section
            className={className ? `section ${className}` : 'section'}
            id={id}
            aria-labelledby={titleId}
        >
            <motion.span
                className='section__rule'
                aria-hidden='true'
                initial={{ scaleX: reduce ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
            />
            <Reveal>
                <SectionHeader index={index} title={title} id={titleId} />
            </Reveal>
            <div className='section__body'>{children}</div>
        </section>
    );
}
