import type { ReactElement } from 'react';
import Apresentation from './components/Apresentation';
import About from './components/About';
import Skills from './components/Skills';
import Experiences from './components/Experiences';
import Projects from './components/Projects';
import '@/assets/styles/components/main/_index.scss';
import ScrollToTop from '@/components/ScroolTop';

export default function Index(): ReactElement {
    return (
        <main id='content' className='container__main' tabIndex={-1}>
            <Apresentation />
            <About />
            <Experiences />
            <Projects />
            <Skills />
            <ScrollToTop />
        </main>
    );
}
