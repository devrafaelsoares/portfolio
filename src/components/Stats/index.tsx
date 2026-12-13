import type { ReactElement } from 'react';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

type Stat = { id: string; value: number; prefix?: string };

const STATS: Stat[] = [
    { id: 'kits', value: 1000, prefix: '+' },
    { id: 'users', value: 800, prefix: '+' },
    { id: 'services', value: 7 },
    { id: 'elections', value: 2 },
];

function CountUp({ value, prefix = '' }: { value: number; prefix?: string }): ReactElement {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
    const reduce = useReducedMotion();
    const { i18n } = useTranslation();
    const [current, setCurrent] = useState(0);
    const format = (n: number) => new Intl.NumberFormat(i18n.language).format(Math.round(n));

    useEffect(() => {
        if (!inView || reduce) return;
        const controls = animate(0, value, {
            duration: 1.1,
            ease: [0.23, 1, 0.32, 1],
            onUpdate: setCurrent,
        });
        return () => controls.stop();
    }, [inView, reduce, value]);

    return (
        <span ref={ref} className='stats__value'>
            {/* Screen readers get the final number, not the animation */}
            <span aria-hidden='true'>
                {prefix}
                {format(reduce ? value : current)}
            </span>
            <span className='visually-hidden'>
                {prefix}
                {format(value)}
            </span>
        </span>
    );
}

export default function Stats(): ReactElement {
    const { t } = useTranslation();
    return (
        <section className='stats' aria-label={t('stats.label')}>
            <dl className='stats__list'>
                {STATS.map(({ id, value, prefix }) => (
                    <div key={id} className='stats__item'>
                        <dt className='stats__label'>{t(`stats.items.${id}.label`)}</dt>
                        <dd className='stats__figure'>
                            <CountUp value={value} prefix={prefix} />
                        </dd>
                        <dd className='stats__context'>{t(`stats.items.${id}.context`)}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
