import { technologyEvents } from '@/data/events';
import Reveal from '@/components/util/Reveal';
import { useTranslation } from 'react-i18next';

export default function Index() {
    const { t } = useTranslation();
    return (
        <ol className='timeline'>
            {technologyEvents.map(({ id }, index) => {
                const key = `experiences.items.${id}`;
                const highlights = t(`${key}.highlights`, { returnObjects: true }) as string[];

                return (
                    <li key={id} className='timeline__item'>
                        <Reveal delay={Math.min(index * 0.05, 0.2)}>
                            <article className='job'>
                                <p className='job__period'>{t(`${key}.period`)}</p>
                                <div className='job__body'>
                                    <h3 className='job__company'>{t(`${key}.company`)}</h3>
                                    <p className='job__role'>{t(`${key}.role`)}</p>
                                    <ul className='job__highlights'>
                                        {highlights.map(highlight => (
                                            <li key={highlight}>{highlight}</li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        </Reveal>
                    </li>
                );
            })}
        </ol>
    );
}
