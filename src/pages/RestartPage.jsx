import { Link } from '../lib/router.jsx';

/* =========================================================
   RESTART, project page

   PORTFOLIO STANDARD FOR INDEPENDENT VENTURES
   This page shows what we can build. It is not documentation
   of how the product works. Keep to this on every venture page:

   Show     name, slogan, a short description, the human problem,
            our philosophy at a high level, two or three screens,
            our role, current status, original visual identity.
   Never    workflows, full feature lists, product rules, technical
   publish  stack or architecture, data handling, engineering
            decisions, test figures, unreleased features, roadmaps,
            navigation maps or user journeys.

   Withheld material is removed from this repository, not hidden
   in it. Full detail lives in private internal documentation.
   ========================================================= */

const IMG = '/work/restart/';

const FACTS = [
  { label: 'Developed by', value: 'Young Timbers, as an independent venture' },
  { label: 'Category', value: 'Personal planning and recovery software' },
  { label: 'Our role', value: 'Strategy, brand, design and engineering' },
  { label: 'Status', value: 'In development' },
];

const PHILOSOPHY = [
  { title: 'Built for returning', copy: 'Most tools celebrate the start. We design for the moment someone comes back.' },
  { title: 'Never behind', copy: 'Nothing in the product should make a person feel they have fallen short.' },
  { title: 'From clutter to clarity', copy: 'A busy head needs a clear next step, not another list.' },
];

const SWATCHES = [
  { name: 'Ink', hex: '#141416' },
  { name: 'Frame', hex: '#19191B' },
  { name: 'Desk', hex: '#E9F0F9' },
  { name: 'Resume blue', hex: '#BCD6F6' },
  { name: 'Lavender', hex: '#E5DEF4' },
  { name: 'Mint', hex: '#D9EED9' },
  { name: 'Butter', hex: '#F5EED2' },
  { name: 'Rose', hex: '#F6E0DC' },
];

const SHOT = {
  src: `${IMG}restart-today-header.jpg`,
  alt: 'The top of the RESTART Today screen',
  caption: 'Today',
  w: 1384,
  h: 196,
};

const ROLE = [
  { label: 'Strategy', value: 'Defining the need and the product that answers it.' },
  { label: 'Brand', value: 'A quiet identity of its own.' },
  { label: 'Design', value: 'The interface and the experience.' },
  { label: 'Engineering', value: 'Built by us, from first line to working product.' },
];

function Section({ id, label, title, children }) {
  return (
    <section className="project__section" id={id} aria-labelledby={`${id}-title`}>
      <div className="container project__grid">
        <div className="project__head">
          <p className="eyebrow">{label}</p>
          <h2 className="project__h" id={`${id}-title`}>{title}</h2>
        </div>
        <div className="project__body">{children}</div>
      </div>
    </section>
  );
}

function Statements({ items }) {
  return (
    <ul className="statements">
      {items.map((item) => (
        <li className="statement" key={item.title}>
          <h3 className="statement__title">{item.title}</h3>
          <p className="statement__copy">{item.copy}</p>
        </li>
      ))}
    </ul>
  );
}

function Details({ items, className = '' }) {
  return (
    <ul className={`detail-list project__details ${className}`.trim()}>
      {items.map((item) => (
        <li className="detail" key={item.label}>
          <span className="detail__label">{item.label}</span>
          <span className="detail__value">{item.value}</span>
        </li>
      ))}
    </ul>
  );
}

function Figure({ shot }) {
  return (
    <figure className="shot">
      <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" decoding="async" />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}

export default function RestartPage() {
  return (
    <article>
      <header className="project__intro">
        <div className="container">
          <Link className="back-link" to="/work">Back to all work</Link>

          <div className="project__intro-grid">
            <div>
              <p className="eyebrow">Independent venture</p>
              <h1 className="project__title">RESTART</h1>
              <p className="project__tagline">Life happens. Keep your place.</p>
            </div>
            <div className="project__intro-body">
              <p className="project__lede">
                A personal recovery, planning and momentum app for founders, freelancers, managers,
                students, job seekers and anyone keeping up with everyday life. It helps people see
                what matters, what can wait and what to do next.
              </p>
              <Details items={FACTS} />
            </div>
          </div>

          <figure className="project__hero shot">
            <img
              src={`${IMG}restart-workspaces.jpg`}
              alt="The RESTART workspaces screen"
              width="1000"
              height="701"
              decoding="async"
            />
          </figure>
        </div>
      </header>

      <Section id="problem" label="The idea" title="Picking things back up">
        <p className="project__text">
          Plans rarely survive a real week. When one slips, the cost is not the lost hour. It is
          the lost thread.
        </p>
        <p className="project__text">
          Anyone can fall behind: a founder between launches, a freelancer juggling clients, a
          student before exams, someone looking for work, a household that never stops. RESTART is
          for the moment after, when the way back should feel simple.
        </p>
        <p className="project__quote">
          The problem is not motivation. It is that picking things back up costs more than it
          should.
        </p>
      </Section>

      <Section id="philosophy" label="Our approach" title="Designed around the return">
        <Statements items={PHILOSOPHY} />
      </Section>

      <Section id="identity" label="Identity" title="A quiet identity of its own">
        <div className="identity">
          <div className="identity__mark" role="img" aria-label="The RESTART mark: a lowercase r with a small square at the end of its arm">
            <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M5.5 19.5V7.6h3.7v2.1c.85-1.6 2.25-2.35 4.2-2.35v3.7c-2.65-.12-4.2.9-4.2 3.6v4.85z" fill="#141416" />
              <rect x="15.3" y="7.6" width="3.7" height="3.7" rx="0.7" fill="#141416" />
            </svg>
          </div>
          <ul className="swatches" aria-label="RESTART colour palette">
            {SWATCHES.map((s) => (
              <li className="swatch" key={s.name}>
                <span className="swatch__chip" style={{ background: s.hex }} aria-hidden="true" />
                <span className="swatch__name">{s.name}</span>
                <span className="swatch__hex">{s.hex}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <section className="project__screens" id="screens" aria-label="Selected screens">
        <div className="container">
          <Figure shot={SHOT} />
        </div>
      </section>

      <Section id="role" label="Our role" title="One studio, start to finish">
        <Details items={ROLE} />
      </Section>

      <Section id="status" label="Status" title="In development">
        <p className="project__text">We will share more when RESTART is ready.</p>
      </Section>

      <section className="page-close">
        <div className="container page-close__inner page-close__inner--split">
          <Link className="back-link" to="/work">Back to all work</Link>
          <div className="page-close__cta">
            <p className="page-close__copy">Have a product in mind? We would like to hear about it.</p>
            <Link className="btn btn--solid" to="/#contact" data-contact-target="form" aria-label="Start a Project">
              <span>Start a Project</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
