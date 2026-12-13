import type { ReactElement } from 'react';
import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaArrowRight } from 'react-icons/fa6';
import classnames from 'classnames';
import type { Project } from '@/types/project';

type Props = {
    project: Project;
    onOpen: () => void;
};

const SLIDE_MS = 5000;

/**
 * Featured case study: real screens that advance on their own.
 * Each segment's fill is a CSS animation; when it ends, the next screen shows.
 * Hover or focus pauses it; reduced motion turns autoplay off.
 */
export default function CaseStudy({ project, onOpen }: Props): ReactElement {
    const { t } = useTranslation();
    const reduce = useReducedMotion();
    const [index, setIndex] = useState(0);
    const screenshots = project.details?.screenshots ?? [];
    const metrics = project.details?.metrics ?? [];
    const current = screenshots[index];

    const next = () => setIndex(i => (i + 1) % screenshots.length);

    return (
        <article className='case' aria-labelledby='case-title'>
            <figure className='case__media'>
                <div className='case__screen'>
                    {screenshots.map((shot, i) => (
                        <img
                            key={shot.url}
                            src={shot.url}
                            alt={i === index ? shot.caption || project.title : ''}
                            aria-hidden={i !== index}
                            className={classnames('case__shot', { 'is-active': i === index })}
                            loading={i === 0 ? 'eager' : 'lazy'}
                            decoding='async'
                        />
                    ))}
                </div>

                <div className='case__progress' role='group' aria-label={t('case.screens')}>
                    {screenshots.map((shot, i) => (
                        <button
                            key={shot.url}
                            type='button'
                            className={classnames('case__segment', {
                                'is-active': i === index,
                                'is-done': i < index,
                            })}
                            onClick={() => setIndex(i)}
                            aria-label={`${t('case.screen')} ${i + 1}: ${shot.caption ?? ''}`}
                            aria-current={i === index ? 'true' : undefined}
                        >
                            <span className='case__segment-track'>
                                <span
                                    key={i === index ? `active-${index}` : 'idle'}
                                    className='case__segment-fill'
                                    style={
                                        i === index && !reduce
                                            ? { animationDuration: `${SLIDE_MS}ms` }
                                            : undefined
                                    }
                                    onAnimationEnd={i === index && !reduce ? next : undefined}
                                />
                            </span>
                        </button>
                    ))}
                </div>

                <figcaption className='case__caption'>
                    <span>{current?.caption}</span>
                    <span className='case__counter'>
                        {String(index + 1).padStart(2, '0')} /{' '}
                        {String(screenshots.length).padStart(2, '0')}
                    </span>
                </figcaption>
            </figure>

            <div className='case__body'>
                <div className='case__intro'>
                    <p className='case__kicker'>{t('case.kicker')}</p>
                    <h3 id='case-title' className='case__title'>
                        {project.title}
                    </h3>
                    <p className='case__text'>{project.description}</p>
                    <button type='button' className='btn btn--primary' onClick={onOpen}>
                        {t('case.open')}
                        <FaArrowRight className='btn__arrow' aria-hidden='true' />
                    </button>
                </div>

                {metrics.length > 0 && (
                    <dl className='case__metrics'>
                        {metrics.map(m => (
                            <div key={m.label}>
                                <dt>{m.label}</dt>
                                <dd>{m.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
            </div>
        </article>
    );
}
