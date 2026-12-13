import type { ReactElement, ReactNode } from 'react';

type Props = {
    index: string;
    title: string;
    id: string;
    children?: ReactNode;
};

/**
 * Numbered section heading that sits in the left rail on wide screens.
 */
export default function SectionHeader({ index, title, id, children }: Props): ReactElement {
    return (
        <header className='section-head'>
            <span className='section-head__index' aria-hidden='true'>
                {index}
            </span>
            <h2 id={id} className='section-head__title'>
                {title}
            </h2>
            {children && <div className='section-head__aside'>{children}</div>}
        </header>
    );
}
