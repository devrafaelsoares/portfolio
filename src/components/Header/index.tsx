import { useContext, useEffect, useRef, useState } from 'react';
import { MenuResponsiveContext } from '@/contexts/MenuContext';
import classnames from 'classnames';
import { useTranslation } from 'react-i18next';
import { useScrollLock } from '@/hooks/useScrollLock';
import { scrollToSection } from '@/utils/scroll';
import Navigation from './components/Navigation';
import Logo from '@/components/icons/Logo';
import '@/assets/styles/components/_header.scss';

export default function Index() {
    const { isActiveMenu, setIsMenuActive } = useContext(MenuResponsiveContext);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const { t, i18n } = useTranslation();
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const headerRef = useRef<HTMLElement>(null);
    const isPortuguese = i18n.language.startsWith('pt');

    useScrollLock(isActiveMenu);

    // Border once scrolled; hide while reading down, show again on the way up
    useEffect(() => {
        let lastY = window.scrollY;
        let ticking = false;
        const update = () => {
            const y = window.scrollY;
            const delta = y - lastY;
            setScrolled(y > 8);
            if (Math.abs(delta) > 6) {
                const focused = document.activeElement;
                const focusInside =
                    headerRef.current?.contains(focused) && focused?.matches(':focus-visible');
                setHidden(delta > 0 && y > 480 && !focusInside);
                lastY = y;
            }
            ticking = false;
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // While the mobile menu is open: Esc closes it, the page behind is inert,
    // focus starts on the first link and returns to the button on close.
    useEffect(() => {
        if (!isActiveMenu) return;
        const outside = document.querySelectorAll<HTMLElement>('#content, .site-footer');
        outside.forEach(el => (el.inert = true));
        const firstLink = document.querySelector<HTMLElement>('.site-nav__link');
        firstLink?.focus({ preventScroll: true });

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsMenuActive(false);
                menuButtonRef.current?.focus();
            }
        };
        // Closing automatically if the screen grows into the desktop layout
        const desktop = window.matchMedia('(min-width: 992px)');
        const onResize = () => desktop.matches && setIsMenuActive(false);

        window.addEventListener('keydown', onKeyDown);
        desktop.addEventListener('change', onResize);
        return () => {
            outside.forEach(el => (el.inert = false));
            window.removeEventListener('keydown', onKeyDown);
            desktop.removeEventListener('change', onResize);
        };
    }, [isActiveMenu, setIsMenuActive]);

    const toggleLanguage = () => {
        i18n.changeLanguage(isPortuguese ? 'en-US' : 'pt-BR');
    };

    return (
        <header
            ref={headerRef}
            className={classnames('site-header', {
                'is-scrolled': scrolled,
                'is-hidden': hidden && !isActiveMenu,
                'is-menu-open': isActiveMenu,
            })}
        >
            <a className='skip-link' href='#content'>
                {t('a11y.skip_to_content')}
            </a>
            <div className='site-header__inner'>
                <a
                    href='#apresentation'
                    className='site-header__brand'
                    onClick={e => {
                        e.preventDefault();
                        if (isActiveMenu) {
                            setIsMenuActive(false);
                            requestAnimationFrame(() =>
                                requestAnimationFrame(() => scrollToSection('apresentation')),
                            );
                        } else {
                            scrollToSection('apresentation');
                        }
                    }}
                >
                    <Logo className='site-header__mark' aria-hidden='true' />
                    <span className='site-header__wordmark'>
                        <span>dev</span>rafaelsoares
                    </span>
                </a>

                <Navigation />

                <div className='site-header__actions'>
                    <button
                        type='button'
                        className='site-header__lang'
                        onClick={toggleLanguage}
                        aria-label={t('header.language_label')}
                        lang={isPortuguese ? 'en' : 'pt-BR'}
                    >
                        <span
                            aria-hidden='true'
                            className={classnames({ 'is-current': isPortuguese })}
                        >
                            PT
                        </span>
                        <span aria-hidden='true' className='site-header__lang-sep'>
                            /
                        </span>
                        <span
                            aria-hidden='true'
                            className={classnames({ 'is-current': !isPortuguese })}
                        >
                            EN
                        </span>
                    </button>

                    <button
                        ref={menuButtonRef}
                        type='button'
                        className='site-header__menu-btn'
                        onClick={() => setIsMenuActive(!isActiveMenu)}
                        aria-expanded={isActiveMenu}
                        aria-controls='site-nav'
                        aria-label={isActiveMenu ? t('header.menu_close') : t('header.menu_open')}
                    >
                        <span className='site-header__menu-icon' aria-hidden='true'>
                            <span />
                            <span />
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
}
