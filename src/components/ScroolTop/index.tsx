import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa6';
import { useTranslation } from 'react-i18next';
import classnames from 'classnames';
import '@/assets/styles/components/_scrool-top.scss';

type Props = {
    /** Distance scrolled (in viewport heights) before the button shows */
    threshold?: number;
};

export default function ScrollToTop({ threshold = 1 }: Props) {
    const [visible, setVisible] = useState(false);
    const { t } = useTranslation();

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > window.innerHeight * threshold);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [threshold]);

    const scrollToTop = () => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };

    return (
        <button
            type='button'
            className={classnames('scroll-to-top', { 'is-visible': visible })}
            onClick={scrollToTop}
            aria-label={t('a11y.back_to_top')}
            tabIndex={visible ? 0 : -1}
            aria-hidden={!visible}
        >
            <FaArrowUp aria-hidden='true' />
        </button>
    );
}
