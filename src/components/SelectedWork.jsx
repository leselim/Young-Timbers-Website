import { Link } from '../lib/router.jsx';
import { KINDS, featuredProject } from '../content/projects.js';

/* =========================================================
   Selected work (homepage)

   A short, quiet introduction to the portfolio: one preview
   and one link. The full list lives on the Work page.
   ========================================================= */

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

        <figure className="selected__figure">
          <img src={project.image} alt={project.imageAlt} width={width} height={height} loading="lazy" decoding="async" />
          <figcaption>
            <strong>{project.name}</strong>
            <span>{KINDS[project.kind].single}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
