import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Capabilities from './components/Capabilities.jsx';
import Intro from './components/Intro.jsx';
import Process from './components/Process.jsx';
import Services from './components/Services.jsx';
import SelectedWork from './components/SelectedWork.jsx';
import Faq from './components/Faq.jsx';
import Founder from './components/Founder.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WorkPage from './pages/WorkPage.jsx';
import RestartPage from './pages/RestartPage.jsx';
import BeauvenPage from './pages/BeauvenPage.jsx';
import NotFound from './pages/NotFound.jsx';
import { RouterProvider, useRoute } from './lib/router.jsx';
import { PROJECTS } from './content/projects.js';
import { VIEWPORT, sectionReveal, still } from './lib/motion.js';

/* Pages that have their own project page, by project slug. A project
   with `page: true` in content/projects.js needs an entry here. */
const PROJECT_PAGES = { restart: RestartPage, beauven: BeauvenPage };

const HOME_TITLE = 'Young Timbers | Independent Digital Product Studio';

/* Maps a path to the page to show and the title for the browser tab. */
function resolve(path) {
  if (path === '/') return { key: 'home', title: HOME_TITLE };
  if (path === '/work') return { key: 'work', Page: WorkPage, title: 'Work | Young Timbers' };
  const match = path.match(/^\/work\/([a-z0-9-]+)$/);
  if (match) {
    const project = PROJECTS.find((p) => p.slug === match[1] && p.page);
    const Page = PROJECT_PAGES[match[1]];
    if (project && Page) return { key: `work/${project.slug}`, Page, title: `${project.name} | Work | Young Timbers` };
  }
  return { key: 'not-found', Page: NotFound, title: 'Page not found | Young Timbers' };
}

function Home() {
  const reduce = useReducedMotion();
  const reveal = reduce ? still(sectionReveal) : sectionReveal;
  return (
    <>
      <Hero />
      <Capabilities />
      <Intro />
      <Process />
      <Services />
      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={VIEWPORT}>
        <SelectedWork />
      </motion.div>
      <Faq />
      <Founder />
      <Contact />
    </>
  );
}

function Site() {
  const { path } = useRoute();
  const route = resolve(path);

  useEffect(() => {
    document.title = route.title;
  }, [route.title]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <Header />

      <main id="main" tabIndex={-1}>
        <div className="page-view" key={route.key}>
          {route.Page ? <route.Page /> : <Home />}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Site />
    </RouterProvider>
  );
}
