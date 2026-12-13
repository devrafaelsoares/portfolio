import type { ReactElement } from 'react';
import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useUrlState } from '@/hooks/useUrlState';
import Reveal from '@/components/util/Reveal';
import Section from '@/components/Section';
import { getProjects } from '@/data/projects';
import { useTranslation } from 'react-i18next';
import { FaArrowRight } from 'react-icons/fa6';
import ProjectModal from './ProjectModal';
import CaseStudy from './CaseStudy';
import '@/assets/styles/components/_card-project.scss';
import '@/assets/styles/components/_case-study.scss';

const FEATURED_ID = 'sofia';

export default function Index(): ReactElement {
    const { t, i18n } = useTranslation();
    const [params, setParams] = useUrlState();
    const projects = getProjects(t);

    // URL state: ?projeto=<id>&tela=<1-based screen>
    const selectedProject = projects.find(p => p.id === params.get('projeto')) ?? null;
    const screen = Math.max(Number(params.get('tela') ?? 1) - 1, 0) || 0;

    // Opened by a click here → closing goes Back, so the Back button and the
    // close button behave the same. Opened from a shared link → just clear it.
    const openedHere = useRef(false);

    const openProject = (id: string) => {
        openedHere.current = true;
        setParams({ projeto: id, tela: null });
    };

    const closeProject = () => {
        if (openedHere.current) {
            openedHere.current = false;
            window.history.back();
        } else {
            setParams({ projeto: null, tela: null }, { replace: true });
        }
    };

    // Unknown project id in the URL: drop it quietly
    const requestedId = params.get('projeto');
    useEffect(() => {
        if (requestedId && !selectedProject) {
            setParams({ projeto: null, tela: null }, { replace: true });
        }
    }, [requestedId, selectedProject, setParams]);

    // Back/forward that closes the modal resets the flag
    useEffect(() => {
        if (!requestedId) openedHere.current = false;
    }, [requestedId]);
    const featured = projects.find(p => p.id === FEATURED_ID);
    const others = projects.filter(p => p.id !== FEATURED_ID);

    const formatDate = (date: Date) =>
        date.toLocaleDateString(i18n.language === 'pt-BR' ? 'pt-BR' : 'en-US', {
            month: 'short',
            year: 'numeric',
        });

    return (
        <Section id='projects' index='03' title={t('projects.title')} className='projects'>
            {featured && (
                <Reveal delay={0.05}>
                    <CaseStudy project={featured} onOpen={() => openProject(featured.id)} />
                </Reveal>
            )}

            <div className='projects__more'>
                <Reveal>
                    <h3 className='projects__subtitle'>{t('projects.more')}</h3>
                </Reveal>

                <ol className='projects__rows'>
                    {others.map((project, i) => (
                        <li key={project.id}>
                            <Reveal delay={Math.min(i * 0.05, 0.15)}>
                                <button
                                    type='button'
                                    className='project-row'
                                    aria-haspopup='dialog'
                                    aria-label={t('projects.details_of', { title: project.title })}
                                    onClick={() => openProject(project.id)}
                                >
                                    <span className='project-row__index' aria-hidden='true'>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className='project-row__media'>
                                        <img
                                            src={project.image.url}
                                            alt=''
                                            className='project-row__image'
                                            loading='lazy'
                                            decoding='async'
                                        />
                                    </span>
                                    <span className='project-row__body'>
                                        <span className='project-row__meta'>
                                            {t(`projects.category_labels.${project.category}`)}
                                            <span aria-hidden='true'> · </span>
                                            {formatDate(project.date)}
                                        </span>
                                        <span className='project-row__title'>{project.title}</span>
                                        <span className='project-row__text'>
                                            {project.description}
                                        </span>
                                        <span className='project-row__footer'>
                                            <span className='project-row__techs'>
                                                {project.technologies?.map(tech => (
                                                    <span key={tech.slug}>{tech.name}</span>
                                                ))}
                                            </span>
                                            <span className='project-row__action'>
                                                {t('projects.view_details')}
                                                <FaArrowRight aria-hidden='true' />
                                            </span>
                                        </span>
                                    </span>
                                </button>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        key={selectedProject.id}
                        project={selectedProject}
                        screen={screen}
                        onScreenChange={i =>
                            setParams({ tela: i > 0 ? String(i + 1) : null }, { replace: true })
                        }
                        onClose={closeProject}
                    />
                )}
            </AnimatePresence>
        </Section>
    );
}
