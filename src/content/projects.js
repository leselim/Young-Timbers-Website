/* =========================================================
   Projects

   The single list the homepage, the Work page and the routes
   all read from. To add a project:

   1. Add an entry below. `kind` is 'venture' (a product we
      build ourselves) or 'client' (work for a client).
   2. Put one preview image in public/work/<slug>/ and point
      `image` at it.
   3. If the project has its own page, create the page
      component and register it in `PROJECT_PAGES` in App.jsx
      (and in build/render-pages.jsx for the preview).
      Leave `page: false` for a project that only appears
      in the list.

   Nothing else needs to change. Empty kinds are not shown.

   Portfolio standard for independent ventures: a venture page
   shows what we can build, not how the product works. Keep the
   summary to one sentence and the status to a plain word such
   as "In development". Product detail, technical detail and
   plans stay in private internal documentation and never enter
   this repository (see the note at the top of RestartPage.jsx).
   ========================================================= */

export const KINDS = {
  venture: { label: 'Independent ventures', single: 'Independent venture' },
  client: { label: 'Client work', single: 'Client project' },
};

export const PROJECTS = [
  {
    slug: 'restart',
    name: 'RESTART',
    kind: 'venture',
    category: 'Personal planning and recovery software',
    status: 'In development',
    featured: true,
    page: true,
    summary:
      'A personal recovery and planning app for anyone who has fallen behind. It turns a crowded head into a clear next step, and helps people pick things back up without starting over.',
    image: '/work/restart/restart-workspaces.jpg',
    imageAlt: 'The RESTART workspaces screen',
    imageSize: [1000, 701],
    /* Optional. When present, the homepage shows this short silent loop
       instead of the still image. Keep it to a few headline screens. */
    video: {
      src: '/work/restart/restart-overview.mp4',
      poster: '/work/restart/restart-overview-poster.jpg',
      label: 'A short silent overview of the RESTART app: its welcome screen, Today and Workspaces',
      size: [576, 1024],
    },
  },
  {
    slug: 'beauven',
    name: 'Beauven',
    kind: 'client',
    category: 'Brand identity and website',
    status: 'Launching 28 February 2027',
    featured: false,
    page: true,
    summary:
      'A complete brand identity and launch website for a women\'s intimatewear label, built around comfort without compromise and confidence without restriction.',
    image: '/work/beauven/beauven-store.jpg',
    imageAlt: 'The Beauven launch website, with a cocoa panel counting down to the store opening',
    imageSize: [1800, 1100],
  },
];

export const featuredProject = () => PROJECTS.find((p) => p.featured) ?? PROJECTS[0];

/* Projects grouped by kind, in the order the kinds are declared,
   skipping any kind with no projects. */
export function groupedProjects() {
  return Object.keys(KINDS)
    .map((kind) => ({ kind, ...KINDS[kind], projects: PROJECTS.filter((p) => p.kind === kind) }))
    .filter((group) => group.projects.length > 0);
}

export const projectPath = (project) => `/work/${project.slug}`;
