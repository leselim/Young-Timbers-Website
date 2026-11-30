/* Renders the pages that are plain React (no animation library) to
   static HTML, so the single-file preview uses exactly the same
   markup as the deployed site. Bundled and run by build-preview.mjs.

   When a project page is added, import it and add it below. */
import { renderToStaticMarkup } from 'react-dom/server';
import SelectedWork from '../src/components/SelectedWork.jsx';
import WorkPage from '../src/pages/WorkPage.jsx';
import RestartPage from '../src/pages/RestartPage.jsx';
import BeauvenPage from '../src/pages/BeauvenPage.jsx';
import NotFound from '../src/pages/NotFound.jsx';

export function renderAll() {
  /* Links become #/path addresses, which work when opened from disk. */
  globalThis.__YT_HASH_ROUTER__ = true;
  return {
    selected: renderToStaticMarkup(<SelectedWork />),
    work: renderToStaticMarkup(<WorkPage />),
    restart: renderToStaticMarkup(<RestartPage />),
    beauven: renderToStaticMarkup(<BeauvenPage />),
    notFound: renderToStaticMarkup(<NotFound />),
  };
}
