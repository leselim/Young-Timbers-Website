import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

/* =========================================================
   A small router

   The site has a handful of pages, so it uses the browser's
   History API directly instead of a routing library. Paths
   look like /work and /work/restart, back and forward work,
   and a path with a #fragment scrolls to that section.

   `hash` mode exists only for the single-file preview, which
   is opened from disk where real paths cannot work. The
   preview build sets globalThis.__YT_HASH_ROUTER__ = true.
   ========================================================= */

const hashMode = () => typeof globalThis !== 'undefined' && globalThis.__YT_HASH_ROUTER__ === true;

export function splitTo(to) {
  const i = to.indexOf('#');
  const rawPath = i < 0 ? to : to.slice(0, i);
  const hash = i < 0 ? '' : to.slice(i + 1);
  return [normalise(rawPath || '/'), hash];
}

export function normalise(path) {
  if (!path || path === '/') return '/';
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/* The href a link should carry. In hash mode, sections of the
   homepage are plain fragments and other pages are #/path. */
export function hrefFor(to) {
  if (!hashMode()) return to;
  const [path, hash] = splitTo(to);
  if (hash) return path === '/' ? `#${hash}` : `#${path}`;
  return path === '/' ? '#/' : `#${path}`;
}

function readLocation() {
  if (typeof window === 'undefined') return { path: '/', hash: '' };
  if (hashMode()) {
    const h = window.location.hash;
    if (h.startsWith('#/')) return { path: normalise(h.slice(1)), hash: '' };
    return { path: '/', hash: h.slice(1) };
  }
  return { path: normalise(window.location.pathname), hash: window.location.hash.slice(1) };
}

const RouterContext = createContext({ path: '/', hash: '', navigate: () => {} });

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState(() => ({ ...readLocation(), nonce: 0, from: 'load' }));
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => setLoc((prev) => ({ ...readLocation(), nonce: prev.nonce + 1, from: 'pop' }));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to) => {
    const [path, hash] = splitTo(to);
    const url = path + (hash ? `#${hash}` : '');
    const current = window.location.pathname + window.location.hash;
    if (url !== current) window.history.pushState(null, '', url);
    setLoc((prev) => ({ path, hash, nonce: prev.nonce + 1, from: 'link' }));
  }, []);

  /* After every navigation: scroll to the fragment or to the top,
     and move focus to the page so keyboard and screen reader users
     start at the new content. The very first load is left alone. */
  useEffect(() => {
    if (first.current) {
      first.current = false;
      if (loc.hash) scrollToId(loc.hash, 'auto');
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (loc.hash) {
      scrollToId(loc.hash, reduce ? 'auto' : 'smooth');
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    const main = document.getElementById('main');
    if (main && loc.from !== 'pop') main.focus({ preventScroll: true });
  }, [loc.nonce]); // eslint-disable-line react-hooks/exhaustive-deps

  const value = useMemo(() => ({ path: loc.path, hash: loc.hash, navigate }), [loc.path, loc.hash, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

/* Sections are mounted by the new page a frame or two after the
   route changes, so look for the element a few times. */
function scrollToId(id, behavior) {
  let tries = 0;
  const go = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior, block: 'start' });
    } else if (tries++ < 20) {
      window.requestAnimationFrame(go);
    }
  };
  window.requestAnimationFrame(go);
}

export const useRoute = () => useContext(RouterContext);

export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRoute();
  const handle = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={hrefFor(to)} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
