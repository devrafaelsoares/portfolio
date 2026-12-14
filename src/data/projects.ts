import type { TFunction } from 'i18next';
import type { Project, ProjectCategory } from '@/types/project';
import type { Image } from '@/types/image';
import type { Technologie } from '@/types/technologie';
import {
    DOCKER,
    FASTAPI,
    JAVA,
    NODEJS,
    POSTGRESQL,
    PYTHON,
    QDRANT,
    RABBITMQ,
    REACT,
    REDIS,
    SPRINGBOOT,
    TYPESCRIPT,
} from '@/data/technologies';
import { developer } from '@/data/developer';

type ProjectData = {
    readonly id: string;
    readonly category: ProjectCategory;
    readonly image: Image;
    readonly date: Date;
    readonly technologies: Technologie[];
    readonly screenshots?: string[];
    readonly url?: string;
};

const projectsData: ProjectData[] = [
    {
        id: 'grifo',
        category: 'DATA',
        image: { url: 'projects/grifo.svg' },
        date: new Date('2026-12-13'),
        url: 'https://github.com/devrafaelsoares/grifo',
        technologies: [PYTHON, POSTGRESQL, DOCKER],
        screenshots: ['projects/screenshots/grifo-capa.svg'],
    },
    {
        id: 'sofia',
        category: 'PLATFORM',
        image: { url: 'projects/sofia.png?v=5' },
        date: new Date('2026-10-03'),
        technologies: [REACT, TYPESCRIPT, PYTHON, FASTAPI, RABBITMQ, QDRANT],
        screenshots: [
            'projects/screenshots/sofia-assistant.webp',
            'projects/screenshots/sofia-dashboard.webp',
            'projects/screenshots/sofia-catalog.webp',
            'projects/screenshots/sofia-orders.webp',
            'projects/screenshots/sofia-appointments.webp',
            'projects/screenshots/sofia-faq.webp',
        ],
    },
    {
        id: 'eduagenda',
        category: 'PLATFORM',
        image: { url: 'projects/eduagenda.svg' },
        date: new Date('2026-06-15'),
        url: 'https://github.com/devrafaelsoares/eduagenda',
        technologies: [TYPESCRIPT, NODEJS, POSTGRESQL, REACT],
        screenshots: ['projects/screenshots/eduagenda-capa.svg'],
    },
    {
        id: 'url_shortener',
        category: 'API',
        image: { url: 'projects/atalho.svg' },
        date: new Date('2025-01-12'),
        url: 'https://github.com/devrafaelsoares/url-shortener',
        technologies: [TYPESCRIPT, NODEJS, POSTGRESQL, REDIS, DOCKER],
        screenshots: ['projects/screenshots/atalho-capa.svg'],
    },
    {
        id: 'spring_auth',
        category: 'API',
        image: { url: 'projects/limiar.svg' },
        date: new Date('2024-02-12'),
        url: 'https://github.com/devrafaelsoares/spring-app-auth',
        technologies: [JAVA, SPRINGBOOT, POSTGRESQL, DOCKER],
        screenshots: ['projects/screenshots/limiar-capa.svg'],
    },
];

export const getProjects = (t: TFunction): Project[] =>
    projectsData
        .map(({ screenshots, ...project }) => {
            const key = `projects.items.${project.id}`;
            const captions = screenshots
                ? (t(`${key}.captions`, { returnObjects: true }) as string[])
                : [];

            return {
                ...project,
                developer,
                title: t(`${key}.title`),
                description: t(`${key}.description`),
                details: {
                    overview: t(`${key}.overview`),
                    features: t(`${key}.features`, { returnObjects: true }) as string[],
                    metrics: t(`${key}.metrics`, { returnObjects: true }) as {
                        label: string;
                        value: string;
                    }[],
                    screenshots: screenshots?.map((url, i) => ({ url, caption: captions[i] })),
                },
            };
        })
        .sort((a, b) => b.date.getTime() - a.date.getTime());
