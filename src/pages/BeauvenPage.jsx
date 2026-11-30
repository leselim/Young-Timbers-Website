import { Link } from '../lib/router.jsx';

/* =========================================================
   Beauven, project page (client work)

   A curated showcase: the idea, our thinking, the identity,
   the guide we delivered, selected screens and a silent
   recording of the launch website. It explains why we made
   the choices we did. It is not a technical write-up.

   The Beauven store opens on 28 February 2027, so the site
   shown here is the pre-launch build.
   ========================================================= */

const IMG = '/work/beauven/';

const FACTS = [
  { label: 'Client', value: 'Beauven' },
  { label: 'Category', value: 'Intimatewear for women' },
  { label: 'Our role', value: 'Brand strategy, identity, web design and engineering' },
  { label: 'Status', value: 'Launching 28 February 2027' },
];

const THINKING = [
  {
    title: 'Comfort first',
    copy:
      'The brand promises comfort without compromise, so the website had to feel that way before anyone read a word. Soft corners, wide margins and nothing that pushes.',
  },
  {
    title: 'Beauty beneath it all',
    copy:
      'The name became the structure. A light ivory frame sits over a deeper cocoa panel, so the page itself shows what the tagline says: depth beneath the surface.',
  },
  {
    title: 'Two warm tones',
    copy:
      'Soft Ivory and Dark Cocoa feel closer to fabric and skin than to a screen. Holding the palette to two tones keeps every page calm and unmistakable.',
  },
  {
    title: 'A voice with presence',
    copy:
      'A high contrast serif carries the name, the headlines and every numeral. A quiet sans handles the reading. One weight throughout, so the hierarchy comes from scale and space.',
  },
  {
    title: 'Motion that settles',
    copy:
      'The wordmark types itself out on cocoa before the page opens. Everything after it arrives slowly and comes to rest. Nothing bounces, and reduced motion is respected.',
  },
  {
    title: 'Say less, mean it',
    copy:
      'Short sentences, sentence case and no exclamation marks. The words invite her in and never instruct her.',
  },
  {
    title: 'A first impression while the store is built',
    copy:
      'Before launch, the site does a small number of things well: it tells the story, counts down to opening day and lets her join the list.',
  },
];

const SWATCHES = [
  { name: 'Soft Ivory', hex: '#EDE6D8' },
  { name: 'Dark Cocoa', hex: '#311B14' },
  { name: 'Sand', hex: '#E5DCCC' },
  { name: 'Linen', hex: '#F6F1E8' },
  { name: 'Porcelain', hex: '#FBF8F2' },
  { name: 'Roast', hex: '#4A2A1F' },
];

const TYPE = [
  { label: 'Display', value: 'Céline, with Italiana as the open stand-in on the web' },
  { label: 'Text', value: 'Instrument Sans' },
];

const SPREADS = [
  { src: `${IMG}guide-cover.jpg`, alt: 'The cover of the Beauven brand identity guide', caption: 'Cover' },
  { src: `${IMG}guide-colourways.jpg`, alt: 'The four wordmark colourways from the guide', caption: 'Colourways' },
  { src: `${IMG}guide-palette.jpg`, alt: 'The primary palette page of the guide', caption: 'Palette' },
  { src: `${IMG}guide-packaging.jpg`, alt: 'The packaging page of the guide: box, tissue, bag and tag', caption: 'Packaging' },
];

const ROLE = [
  { label: 'Strategy', value: 'Positioning, voice and the idea the brand is built on.' },
  { label: 'Brand', value: 'The wordmark, monogram, palette, type and a full identity guide.' },
  { label: 'Design', value: 'The website, from layout and motion to the smallest interface detail.' },
  { label: 'Engineering', value: 'Built by us, from first line to a working site.' },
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

function Shot({ src, alt, caption, w, h }) {
  return (
    <figure className="shot">
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

function ScreenGroup({ label, title, copy, variant, children }) {
  return (
    <div className="screens-group">
      <div>
        <p className="eyebrow">{label}</p>
        <h3 className="screens-group__title">{title}</h3>
      </div>
      <p className="screens-group__copy">{copy}</p>
      <div className={`screens-group__shots screens-group__shots--${variant}`}>{children}</div>
    </div>
  );
}

export default function BeauvenPage() {
  return (
    <article>
      <header className="project__intro">
        <div className="container">
          <Link className="back-link" to="/work">Back to all work</Link>

          <div className="project__intro-grid">
            <div>
              <p className="eyebrow">Client project</p>
              <h1 className="project__title">Beauven</h1>
              <p className="project__tagline">Beauty beneath it all.</p>
            </div>
            <div className="project__intro-body">
              <p className="project__lede">
                Intimatewear for women who deserve comfort without compromise and confidence
                without restriction. We shaped the brand identity and the launch website ahead of
                the store opening on 28 February 2027.
              </p>
              <Details items={FACTS} />
            </div>
          </div>

          <figure className="project__hero shot">
            <img
              src={`${IMG}beauven-store.jpg`}
              alt="The Beauven launch website: a cocoa panel counting down to the store opening"
              width="1800"
              height="1100"
              decoding="async"
            />
          </figure>
        </div>
      </header>

      <Section id="idea" label="The idea" title="Make the brand feel like the clothes">
        <p className="project__text">
          Beauven began with the little things. The bra that does not work with a favourite outfit.
          The straps that show when they should not. The quiet choice between looking beautiful and
          feeling comfortable.
        </p>
        <p className="project__text">
          So the question we set ourselves was simple. How does a screen feel as comfortable and as
          assured as the pieces it will one day sell? We started with that feeling and worked
          outward, into the name, the colour, the type and the way every page moves.
        </p>
        <p className="project__quote">
          Beauty is not just what the world sees. It is also what you feel.
        </p>
      </Section>

      <Section id="thinking" label="Our thinking" title="Why it looks and moves the way it does">
        <Statements items={THINKING} />
      </Section>

      <Section id="identity" label="Identity" title="Ivory and cocoa">
        <p className="project__text">
          The wordmark carries the brand on its own, set in a refined display serif with the word
          space drawn closed. The single B becomes a monogram for the small places: a browser tab,
          an avatar, a woven label.
        </p>
        <div className="identity">
          <div className="identity__mark identity__mark--plain" role="img" aria-label="The Beauven monogram: an ivory capital B on a dark cocoa square">
            <svg width="96" height="96" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
              <rect width="64" height="64" rx="12" fill="#311B14" />
              <path
                fill="#EDE6D8"
                transform="translate(15.58 51.00) scale(0.05429 -0.05429)"
                d="M70 692Q186 700 275 700Q522 700 522 535Q522 473 486.0 428.5Q450 384 371 368Q447 359 491.0 322.0Q535 285 535 193Q535 0 288 0H70ZM153 10H288Q377 10 414.5 56.5Q452 103 452.0 199.0Q452 295 414.0 327.0Q376 359 301 361H153ZM275 690Q217 690 153 683V371H301Q442 377 442 533Q442 609 400.0 649.5Q358 690 275 690Z"
              />
            </svg>
          </div>
          <ul className="swatches" aria-label="Beauven colour palette">
            {SWATCHES.map((s) => (
              <li className="swatch" key={s.name}>
                <span className="swatch__chip" style={{ background: s.hex }} aria-hidden="true" />
                <span className="swatch__name">{s.name}</span>
                <span className="swatch__hex">{s.hex}</span>
              </li>
            ))}
          </ul>
        </div>
        <Details items={TYPE} />
      </Section>

      <Section id="guide" label="The brand guide" title="Everything written down">
        <p className="project__text">
          So the brand stays consistent long after we have handed it over, we delivered a complete
          identity guide. It covers the story and voice, the wordmark and its rules, colour, type,
          layout, icons, motion, and how the brand lives on stationery, packaging and social.
        </p>
        <p className="project__text">
          Forty four pages, designed to be as considered as the brand it describes.
        </p>
        <p>
          <a
            className="btn btn--ghost"
            href={`${IMG}Beauven-Brand-Identity-Guide.pdf`}
            download
            aria-label="Download the Beauven brand identity guide as a PDF"
          >
            <span>Download the guide (PDF)</span>
          </a>
        </p>
        <div className="spreads">
          {SPREADS.map((s) => (
            <Shot key={s.src} src={s.src} alt={s.alt} caption={s.caption} w={1600} h={1000} />
          ))}
        </div>
      </Section>

      <section className="project__screens" id="screens" aria-label="Selected screens">
        <div className="container">
          <ScreenGroup
            label="The website"
            title="Say hello"
            copy="The home page opens with one headline, three ways to reach the brand and a form that feels like writing a note."
            variant="single"
          >
            <Shot
              src={`${IMG}beauven-home.jpg`}
              alt="The Beauven home page with a headline and a contact form"
              w={1800}
              h={1100}
            />
          </ScreenGroup>

          <ScreenGroup
            label="The website"
            title="The story and the store"
            copy="The story holds its headline in place while the words scroll past. The store turns the panel to cocoa and counts down to opening day."
            variant="pair"
          >
            <Shot
              src={`${IMG}beauven-story.jpg`}
              alt="The Beauven Our Story page"
              caption="Our Story"
              w={1800}
              h={1100}
            />
            <Shot
              src={`${IMG}beauven-store.jpg`}
              alt="The Beauven store page with a launch countdown"
              caption="Store"
              w={1800}
              h={1100}
            />
          </ScreenGroup>

          <ScreenGroup
            label="The website"
            title="On a phone"
            copy="The same calm in one column. The columns stack and the margins tighten, but nothing is crowded."
            variant="phones"
          >
            <Shot
              src={`${IMG}beauven-mobile-home.jpg`}
              alt="The Beauven home page on a phone"
              caption="Home"
              w={780}
              h={1688}
            />
            <Shot
              src={`${IMG}beauven-mobile-store.jpg`}
              alt="The Beauven store page on a phone"
              caption="Store"
              w={780}
              h={1688}
            />
          </ScreenGroup>
        </div>
      </section>

      <Section id="film" label="In motion" title="The launch website, recorded">
        <p className="project__text">
          A silent walkthrough of the website that opens on 28 February 2027: the opening curtain,
          the story, the store countdown, search and the contact form.
        </p>
        <figure className="film">
          <video
            className="film__video"
            controls
            muted
            playsInline
            preload="metadata"
            poster={`${IMG}beauven-website-walkthrough-poster.jpg`}
            width="1280"
            height="800"
            aria-label="A silent screen recording of the Beauven website, showing its opening curtain, Our Story page, store countdown, search and contact form"
          >
            <source src={`${IMG}beauven-website-walkthrough.mp4`} type="video/mp4" />
          </video>
          <figcaption>Pre-launch recording of the Beauven website</figcaption>
        </figure>
      </Section>

      <Section id="role" label="Our role" title="One studio, start to finish">
        <Details items={ROLE} />
      </Section>

      <Section id="status" label="Status" title="Launching 28 February 2027">
        <p className="project__text">
          The Beauven store opens on Sunday, 28 February 2027. Until then, the website tells the
          story and keeps a list of those who want to be first through the doors.
        </p>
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
