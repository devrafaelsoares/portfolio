import type { ReactElement } from 'react';
import Section from '@/components/Section';
import Timeline from '@/components/Timeline';
import { useTranslation } from 'react-i18next';
import '@/assets/styles/components/_timeline.scss';

export default function Index(): ReactElement {
    const { t } = useTranslation();
    return (
        <Section id='experiences' index='02' title={t('experiences.title')} className='experience'>
            <Timeline />
        </Section>
    );
}
