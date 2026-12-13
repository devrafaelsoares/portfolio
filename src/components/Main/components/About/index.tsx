import type { ReactElement } from 'react';
import { useEffect, useRef, useState } from 'react';
import { FaCheck, FaRegCopy } from 'react-icons/fa6';
import { useTranslation } from 'react-i18next';
import Reveal from '@/components/util/Reveal';
import Section from '@/components/Section';

const facts = ['focus', 'education'] as const;

export default function Index(): ReactElement {
    const { t } = useTranslation();
    const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
    const timer = useRef<number>();
    const bio = t('about.bio');

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const copyBio = async () => {
        try {
            await navigator.clipboard.writeText(bio);
            setCopyState('copied');
        } catch {
            setCopyState('failed');
        }
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopyState('idle'), 2500);
    };

    return (
        <Section id='about' index='01' title={t('about.title')} className='about'>
            <Reveal delay={0.05}>
                <p className='about__statement'>{t('about.statement')}</p>
            </Reveal>

            <Reveal delay={0.1}>
                <dl className='about__facts'>
                    {facts.map(key => (
                        <div key={key} className='about__fact'>
                            <dt>{t(`about.facts.${key}.label`)}</dt>
                            <dd>{t(`about.facts.${key}.value`)}</dd>
                        </div>
                    ))}
                </dl>
            </Reveal>

            <Reveal delay={0.1}>
                <figure className='about__bio'>
                    <figcaption className='about__bio-head'>
                        <span>{t('about.bio_label')}</span>
                        <button
                            type='button'
                            className='btn btn--ghost about__copy'
                            onClick={copyBio}
                            data-state={copyState}
                        >
                            {copyState === 'copied' ? (
                                <FaCheck aria-hidden='true' />
                            ) : (
                                <FaRegCopy aria-hidden='true' />
                            )}
                            <span aria-live='polite'>{t(`about.copy_${copyState}`)}</span>
                        </button>
                    </figcaption>
                    <blockquote>
                        <p>{bio}</p>
                    </blockquote>
                </figure>
            </Reveal>
        </Section>
    );
}
