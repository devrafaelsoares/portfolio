import { FaArrowDown, FaArrowRight, FaGithub, FaLinkedin } from 'react-icons/fa6';
import { useTranslation } from 'react-i18next';
import { developer } from '@/data/developer';
import Reveal from '@/components/util/Reveal';
import Section from '@/components/Section';
import '@/assets/styles/components/_footer.scss';

export default function Index() {
    const { t } = useTranslation();
    const year = new Date().getFullYear();
    const { email, name, sociakMedia } = developer;

    return (
        <footer className='site-footer'>
            <Section id='contact' index='05' title={t('contact.title')} className='contact'>
                <Reveal delay={0.05}>
                    <p className='contact__lead'>{t('contact.lead')}</p>
                    <a href={`mailto:${email}`} className='contact__email'>
                        <span>{email}</span>
                        <FaArrowRight aria-hidden='true' />
                    </a>
                </Reveal>

                <Reveal delay={0.1}>
                    <ul className='contact__links'>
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
                            <a
                                href='/resume.pdf'
                                download='Curriculo-Rafael-Henrique.pdf'
                                className='text-link'
                            >
                                <FaArrowDown aria-hidden='true' />
                                {t('contact.resume')}
                            </a>
                        </li>
                    </ul>
                </Reveal>
            </Section>

            <div className='site-footer__bottom'>
                <p>
                    © {year} {name}
                </p>
                <p>{t('contact.location')}</p>
            </div>
        </footer>
    );
}
