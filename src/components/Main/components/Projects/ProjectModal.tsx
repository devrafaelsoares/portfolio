import type { ReactElement, PointerEvent as ReactPointerEvent } from 'react';
import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Project } from '@/types/project';
import { useTranslation } from 'react-i18next';
import { FaXmark, FaChevronLeft, FaChevronRight, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import classnames from 'classnames';
import { useScrollLock } from '@/hooks/useScrollLock';

interface ProjectModalProps {
    project: Project;
    /** Zero-based screenshot index (kept in the URL by the parent) */
    screen: number;
    onScreenChange: (index: number) => void;
    onClose: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SWIPE_THRESHOLD = 50;

export default function ProjectModal({
    project,
    screen,
    onScreenChange,
    onClose,
}: ProjectModalProps): ReactElement {
    const { t, i18n } = useTranslation();
    const reduce = useReducedMotion();
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const thumbsRef = useRef<HTMLDivElement>(null);
    const swipeStart = useRef<number | null>(null);

    const screenshots = project.details?.screenshots ?? [];
    const count = screenshots.length;
    const index = count ? Math.min(Math.max(screen, 0), count - 1) : 0;
    const current = screenshots[index];
    const metrics = project.details?.metrics ?? [];
    const features = project.details?.features ?? [];

    const go = (delta: number) => {
        if (count < 2) return;
        onScreenChange((index + delta + count) % count);
    };

    // Focus in on open, back to the trigger on close
    useEffect(() => {
        const previouslyFocused = document.activeElement as HTMLElement | null;
        closeRef.current?.focus({ preventScroll: true });
        return () => previouslyFocused?.focus({ preventScroll: true });
    }, []);

    // Lock page scroll while open (iOS-safe, shared with the mobile menu)
    useScrollLock(true);

    // Keep the active thumbnail in view
    useEffect(() => {
        const thumb = thumbsRef.current?.children[index] as HTMLElement | undefined;
        thumb?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }, [index]);

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            e.stopPropagation();
            onClose();
            return;
        }
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);

        // Keep Tab inside the dialog
        if (e.key === 'Tab' && dialogRef.current) {
            const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            );
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last?.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first?.focus();
            }
        }
    };

    // Touch swipe on the image
    const onPointerDown = (e: ReactPointerEvent) => {
        if (e.pointerType !== 'mouse') swipeStart.current = e.clientX;
    };
    const onPointerUp = (e: ReactPointerEvent) => {
        if (swipeStart.current === null) return;
        const dx = e.clientX - swipeStart.current;
        swipeStart.current = null;
        if (Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? 1 : -1);
    };

    const formatDate = (date: Date) =>
        date.toLocaleDateString(i18n.language === 'pt-BR' ? 'pt-BR' : 'en-US', {
            month: 'long',
            year: 'numeric',
        });

    const linkLabel = project.url?.includes('github.com')
        ? t('projects.modal.view_code')
        : t('projects.modal.view_project');

    return (
        <motion.div
            className='project-modal__backdrop'
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
        >
            <motion.div
                ref={dialogRef}
                className='project-modal'
                onClick={e => e.stopPropagation()}
                onKeyDown={onKeyDown}
                role='dialog'
                aria-modal='true'
                aria-labelledby='project-modal-title'
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                    reduce
                        ? { opacity: 0, transition: { duration: 0.12 } }
                        : { opacity: 0, y: 8, scale: 0.99, transition: { duration: 0.18 } }
                }
                transition={{ duration: 0.28, ease: EASE_OUT }}
            >
                {/* ── Top bar (always visible) ───────────────────────────── */}
                <header className='project-modal__bar'>
                    <p className='project-modal__meta'>
                        {t(`projects.category_labels.${project.category}`)}
                        <span aria-hidden='true'> · </span>
                        {formatDate(project.date)}
                    </p>
                    <button
                        ref={closeRef}
                        type='button'
                        className='project-modal__close'
                        onClick={onClose}
                        aria-label={t('projects.close_modal')}
                    >
                        <FaXmark aria-hidden='true' />
                        <kbd className='project-modal__kbd' aria-hidden='true'>
                            Esc
                        </kbd>
                    </button>
                </header>

                {/* ── Stage: screenshots or cover ────────────────────────── */}
                <figure className='project-modal__stage'>
                    <div
                        className='project-modal__viewer'
                        onPointerDown={onPointerDown}
                        onPointerUp={onPointerUp}
                        onPointerCancel={() => (swipeStart.current = null)}
                    >
                        {count > 0 ? (
                            screenshots.map((shot, i) => (
                                <img
                                    key={shot.url}
                                    src={shot.url}
                                    alt={i === index ? shot.caption || project.title : ''}
                                    aria-hidden={i !== index}
                                    className={classnames('project-modal__shot', {
                                        'is-active': i === index,
                                    })}
                                    decoding='async'
                                    draggable={false}
                                />
                            ))
                        ) : (
                            <img
                                src={project.image.url}
                                alt=''
                                className='project-modal__shot is-active is-cover'
                            />
                        )}

                        {count > 1 && (
                            <>
                                <button
                                    type='button'
                                    className='project-modal__nav project-modal__nav--prev'
                                    onClick={() => go(-1)}
                                    aria-label={t('projects.modal.previous_image')}
                                >
                                    <FaChevronLeft aria-hidden='true' />
                                </button>
                                <button
                                    type='button'
                                    className='project-modal__nav project-modal__nav--next'
                                    onClick={() => go(1)}
                                    aria-label={t('projects.modal.next_image')}
                                >
                                    <FaChevronRight aria-hidden='true' />
                                </button>
                            </>
                        )}
                    </div>

                    {count > 0 && (
                        <figcaption className='project-modal__caption'>
                            <span aria-live='polite'>{current?.caption}</span>
                            {count > 1 && (
                                <span className='project-modal__counter'>
                                    {String(index + 1).padStart(2, '0')} /{' '}
                                    {String(count).padStart(2, '0')}
                                </span>
                            )}
                        </figcaption>
                    )}

                    {count > 1 && (
                        <div className='project-modal__thumbnails' ref={thumbsRef}>
                            {screenshots.map((s, i) => (
                                <button
                                    type='button'
                                    key={s.url}
                                    className={classnames('project-modal__thumb', {
                                        'is-active': i === index,
                                    })}
                                    onClick={() => onScreenChange(i)}
                                    aria-label={`${t('projects.modal.thumbnail')} ${i + 1}`}
                                    aria-current={i === index ? 'true' : undefined}
                                >
                                    <img src={s.url} alt='' loading='lazy' decoding='async' />
                                </button>
                            ))}
                        </div>
                    )}
                </figure>

                {/* ── Details panel (scrolls on its own on desktop) ───────── */}
                <div className='project-modal__panel'>
                    <h2 id='project-modal-title' className='project-modal__title'>
                        {project.title}
                    </h2>

                    {project.url && (
                        <a
                            href={project.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='btn btn--primary project-modal__link'
                        >
                            {linkLabel}
                            <FaArrowUpRightFromSquare className='btn__arrow' aria-hidden='true' />
                        </a>
                    )}

                    {metrics.length > 0 && (
                        <dl className='project-modal__metrics'>
                            {metrics.map(m => (
                                <div key={m.label}>
                                    <dt>{m.label}</dt>
                                    <dd>{m.value}</dd>
                                </div>
                            ))}
                        </dl>
                    )}

                    <section className='project-modal__section'>
                        <h3>{t('projects.modal.overview')}</h3>
                        <p className='project-modal__text'>
                            {project.details?.overview || project.description}
                        </p>
                    </section>

                    {features.length > 0 && (
                        <section className='project-modal__section'>
                            <h3>{t('projects.modal.features')}</h3>
                            <ol className='project-modal__features'>
                                {features.map((feature, i) => {
                                    const [name, ...rest] = feature.split(' — ');
                                    return (
                                        <li key={feature}>
                                            <span
                                                className='project-modal__feature-index'
                                                aria-hidden='true'
                                            >
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <span>
                                                {rest.length > 0 ? (
                                                    <>
                                                        <strong>{name}</strong>
                                                        <span>{rest.join(' — ')}</span>
                                                    </>
                                                ) : (
                                                    <span>{feature}</span>
                                                )}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ol>
                        </section>
                    )}

                    {project.technologies && project.technologies.length > 0 && (
                        <section className='project-modal__section'>
                            <h3>{t('projects.modal.technologies')}</h3>
                            <ul className='project-modal__techs'>
                                {project.technologies.map(tech => (
                                    <li key={tech.slug}>
                                        <img src={tech.url} alt='' />
                                        {tech.name}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}
