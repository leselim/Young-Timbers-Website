import { Link } from '../lib/router.jsx';
import { KINDS, groupedProjects, projectPath } from '../content/projects.js';

/* =========================================================
   Work

   The portfolio. Projects are grouped by kind (independent
   ventures, client work) and only kinds that have projects
   are shown. The featured project gets the wider layout.
   ========================================================= */

function Entry({ project }) {
  const [width, height] = project.imageSize;
  const to = projectPath(project);
  const linked = project.page;

  const media = (
    <img src={project.image} alt={linked ? '' : project.imageAlt} width={width} height={height} loading="lazy" decoding="async" />
  );

  return (
    <article className="entry">
      {linked ? (
        <Link className="entry__media" to={to} aria-hidden="true" tabIndex={-1}>
          {media}
        </Link>
      ) : (
        <div className="entry__media">{media}</div>
      )}

      <div className="entry__body">
        <p className="eyebrow">{KINDS[project.kind].single}</p>
        <h3 className="entry__name">
          {linked ? <Link to={to}>{project.name}</Link> : project.name}
        </h3>
        <p className="entry__summary">{project.summary}</p>

        <ul className="detail-list entry__meta">
          <li className="detail">
            <span className="detail__label">Category</span>
            <span className="detail__value">{project.category}</span>
          </li>
          <li className="detail">
            <span className="detail__label">Status</span>
            <span className="detail__value">{project.status}</span>
          </li>
        </ul>

        {linked && (
          <Link className="btn btn--ghost" to={to} aria-label={`View the ${project.name} project`}>
            <span>View project</span>
          </Link>
        )}
      </div>
    </article>
  );
}

export default function WorkPage() {
  const groups = groupedProjects();

  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div>
            <p className="eyebrow">Work</p>
            <h1 className="page-title">From ideas to real products.</h1>
          </div>
          <p className="page-lede">
            We work with ambitious founders and businesses while developing original products of
            our own. Different ideas, different challenges, one thoughtful approach to building.
          </p>
        </div>
      </section>

      <section className="work-list" aria-label="Projects">
        <div className="container">
          {groups.map((group) => (
            <div className="work-group" key={group.kind}>
              <h2 className="work-group__label eyebrow">{group.label}</h2>
              <ul className="work-items">
                {group.projects.map((project) => (
                  <li key={project.slug} className={project.featured ? 'work-item work-item--featured' : 'work-item'}>
                    <Entry project={project} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="page-close">
        <div className="container page-close__inner">
          <p className="page-close__copy">Have a product in mind? We would like to hear about it.</p>
          <Link className="btn btn--solid" to="/#contact" data-contact-target="form" aria-label="Start a Project">
            <span>Start a Project</span>
          </Link>
        </div>
      </section>
    </>
  );
}

