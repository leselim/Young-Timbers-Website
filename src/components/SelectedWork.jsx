import { useEffect, useRef, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { KINDS, featuredProject } from '../content/projects.js';

/* =========================================================
   Selected work (homepage)

   A short, quiet introduction to the portfolio: one preview
   and one link. The full list lives on the Work page.
   ========================================================= */

/* A short silent loop. It plays on its own only when the visitor has not asked
   for reduced motion, pauses when scrolled out of view, and always has a
   visible pause control. */
function LoopVideo({ video }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [width, height] = video.size;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.pause();
      setPlaying(false);
      return undefined;
    }
    if (!('IntersectionObserver' in window)) return undefined;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="loop">
      <video
        ref={ref}
        className="loop__video"
        src={video.src}
        poster={video.poster}
        width={width}
        height={height}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={video.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="loop__toggle"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        aria-pressed={!playing}
      >
        {playing ? (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
            <rect x="2" y="1.5" width="2.8" height="9" fill="currentColor" />
            <rect x="7.2" y="1.5" width="2.8" height="9" fill="currentColor" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
            <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}

export default function SelectedWork() {
  const project = featuredProject();
  const [width, height] = project.imageSize;

  return (
    <section className="selected" id="selected-work" aria-labelledby="selected-title">
      <div className="container selected__grid">
        <div className="selected__intro">
          <p className="eyebrow">Our work</p>
          <h2 className="selected__title" id="selected-title">Selected work</h2>
          <p className="selected__lead">Ideas made real.</p>
          <p className="selected__copy">
            A selection of digital products and experiences we have brought to life through
            research, strategy, design and engineering.
          </p>
          <Link className="btn btn--ghost" to="/work">
            <span>Explore our work</span>
          </Link>
        </div>

        <figure className={`selected__figure${project.video ? ' selected__figure--video' : ''}`}>
          {project.video ? (
            <LoopVideo video={project.video} />
          ) : (
            <img src={project.image} alt={project.imageAlt} width={width} height={height} loading="lazy" decoding="async" />
          )}
          <figcaption>
            <strong>{project.name}</strong>
            <span>{KINDS[project.kind].single}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
