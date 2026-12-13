import type { ReactElement } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaArrowRight, FaArrowDown, FaEnvelope } from 'react-icons/fa6';
import { useTranslation } from 'react-i18next';
import { scrollToSection } from '@/utils/scroll';
import { developer } from '@/data/developer';
import Reveal from '@/components/util/Reveal';
import Stats from '@/components/Stats';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const NOW_ROWS = ['work', 'building', 'stack', 'base'] as const;

export default function Index(): ReactElement {
    const { name, email, sociakMedia } = developer;
    const { t } = useTranslation();
    const reduce = useReducedMotion();
    const words = name.split(' ');

    return (
        <section className='hero' id='apresentation' aria-labelledby='hero-title'>
            <div className='hero__inner'>
                <div className='hero__intro'>
                    <Reveal>
                        <p className='hero__kicker'>{t('apresentation.role_title')}</p>
                    </Reveal>

                    {/* Each word rises out of a mask */}
                    <h1 id='hero-title' className='hero__name' aria-label={name}>
                        {words.map((word, i) => (
                            <span key={word} className='hero__name-line' aria-hidden='true'>
                                <motion.span
                                    className='hero__name-word'
                                    initial={{ y: reduce ? 0 : '105%' }}
                                    animate={{ y: 0 }}
                                    transition={{
                                        duration: 0.7,
                                        delay: 0.05 + i * 0.08,
                                        ease: EASE_OUT,
                                    }}
                                >
                                    {word}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <Reveal delay={0.2}>
                        <p className='hero__lead'>{t('apresentation.role')}</p>
                    </Reveal>

                    <Reveal delay={0.25}>
                        <div className='hero__actions'>
                            <a
                                href='#projects'
                                className='btn btn--primary'
                                onClick={e => {
                                    e.preventDefault();
                                    scrollToSection('projects');
                                }}
                            >
                                {t('apresentation.see_projects')}
                                <FaArrowRight className='btn__arrow' aria-hidden='true' />
                            </a>
                            <a
                                href='/resume.pdf'
                                download='Curriculo-Rafael-Henrique.pdf'
                                className='btn btn--secondary'
                            >
                                {t('apresentation.download_cv')}
                                <span className='btn__meta'>PDF · 79 KB</span>
                                <FaArrowDown
                                    className='btn__arrow btn__arrow--down'
                                    aria-hidden='true'
                                />
                            </a>
                        </div>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <ul className='hero__links' aria-label={t('a11y.profiles')}>
                            <li>
                                <a
                                    href={sociakMedia?.github}
                                    target='_blank'
                                    rel='noreferrer'
                                    className='text-link'
                                >
                                    <FaGithub aria-hidden='true' />
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a
                                    href={sociakMedia?.linkedin}
                                    target='_blank'
                                    rel='noreferrer'
                                    className='text-link'
                                >
                                    <FaLinkedin aria-hidden='true' />
                                    LinkedIn
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${email}`} className='text-link'>
                                    <FaEnvelope aria-hidden='true' />
                                    {t('apresentation.email')}
                                </a>
                            </li>
                        </ul>
                    </Reveal>
                </div>

                <Reveal delay={0.3} className='hero__now'>
                    <aside aria-labelledby='now-title'>
                        <h2 id='now-title' className='hero__now-title'>
                            {t('now.title')}
                        </h2>
                        <dl className='hero__now-list'>
                            {NOW_ROWS.map(key => (
                                <div key={key} className='hero__now-row'>
                                    <dt>{t(`now.${key}.label`)}</dt>
                                    <dd>
                                        {(
                                            t(`now.${key}.items`, {
                                                returnObjects: true,
                                            }) as string[]
                                        ).map(item => (
                                            <span key={item}>{item}</span>
                                        ))}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </aside>
                </Reveal>
            </div>

            <div className='hero__stats'>
                <Stats />
            </div>
        </section>
    );
}
