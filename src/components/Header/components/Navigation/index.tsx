import type { MouseEvent } from 'react';
import { useContext } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import classnames from 'classnames';
import { useTranslation } from 'react-i18next';
import { MenuResponsiveContext } from '@/contexts/MenuContext';
import { navData } from '@/data/nav';
import { developer } from '@/data/developer';
import { useActiveSection } from '@/hooks/useActiveSection';
import { scrollToSection } from '@/utils/scroll';

const sectionIds = navData.map(n => n.url);

export default function Index() {
    const { isActiveMenu, setIsMenuActive } = useContext(MenuResponsiveContext);
    const { t } = useTranslation();
    const active = useActiveSection(sectionIds);

    const onNavigate = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        if (isActiveMenu) {
            // Let the scroll lock release first, then scroll from the real position
            setIsMenuActive(false);
            requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
        } else {
            scrollToSection(id);
        }
    };

    return (
        <nav
            id='site-nav'
            aria-label={t('a11y.main_nav')}
            className={classnames('site-nav', { 'is-open': isActiveMenu })}
        >
            <div className='site-nav__scroller'>
                <ul className='site-nav__list'>
                    {navData.map(({ url, name }, index) => (
                        <li
                            key={url}
                            className='site-nav__item'
                            style={{ '--i': index } as React.CSSProperties}
                        >
                            <a
                                href={`#${url}`}
                                className={classnames('site-nav__link', {
                                    'is-active': active === url,
                                })}
                                aria-current={active === url ? 'location' : undefined}
                                onClick={e => onNavigate(e, url)}
                            >
                                <span className='site-nav__index' aria-hidden='true'>
                                    {String(index).padStart(2, '0')}
                                </span>
                                {t(`nav.${name}`)}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Only shown in the mobile panel */}
                <div
                    className='site-nav__footer'
                    style={{ '--i': navData.length } as React.CSSProperties}
                >
                    <a href={`mailto:${developer.email}`} className='site-nav__email'>
                        {developer.email}
                    </a>
                    <div className='site-nav__social'>
                        <a
                            href={developer.sociakMedia?.github}
                            target='_blank'
                            rel='noreferrer'
                            className='text-link'
                        >
                            <FaGithub aria-hidden='true' />
                            GitHub
                        </a>
                        <a
                            href={developer.sociakMedia?.linkedin}
                            target='_blank'
                            rel='noreferrer'
                            className='text-link'
                        >
                            <FaLinkedin aria-hidden='true' />
                            LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
