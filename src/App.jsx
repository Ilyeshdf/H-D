import { ScrollProgress } from './components/ui/ScrollProgress';
import { ParticleBackground } from './components/ui/ParticleBackground';
import { GridBackground } from './components/ui/GridBackground';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

import { SmoothScroll } from './components/ui/SmoothScroll';

function App() {
    return (
        <SmoothScroll>
            <div className="min-h-screen">
                <ScrollProgress />
                <ParticleBackground />
                <GridBackground />
                <Navigation />

                <main role="main">
                    <Hero />
                    <About />
                    <Skills />
                    <Projects />
                    <Contact />
                </main>

                <Footer />
                <ScrollToTop />
            </div>
        </SmoothScroll>
    );
}

export default App;
