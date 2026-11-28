import { Link } from '../lib/router.jsx';

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="container page-head__grid">
        <div>
          <p className="eyebrow">Page not found</p>
          <h1 className="page-title">We could not find that page.</h1>
        </div>
        <div className="page-lede">
          <p>The address may have changed, or the page may no longer exist.</p>
          <p className="page-lede__links">
            <Link className="btn btn--ghost" to="/"><span>Back to home</span></Link>
            <Link className="btn btn--ghost" to="/work"><span>See our work</span></Link>
          </p>
        </div>
      </div>
    </section>
  );
}
