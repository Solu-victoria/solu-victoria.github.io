# Victoria Ofuasia — personal research portfolio

A lightweight, static GitHub Pages portfolio. It uses semantic HTML, modular CSS and vanilla JavaScript; there is no server, database, authentication or build step. Facts explicitly supplied in the brief are used as provided; all other personal descriptions, research claims and outcomes remain clearly marked placeholders until Victoria supplies verified original copy.

## Files

- `index.html` — homepage, research, interactive constellation, selected projects, publications, community, contact.
- `project.html` — shared, data-driven project case-study page. Six project links open distinct studies using `?id=...`.
- `content.js` — editable portfolio content and project case-study fields. Keep placeholder text bracketed until it is replaced with verified, original content.
- `styles.css` — responsive design system and case-study styling.
- `script.js` — progressive enhancements, navigation, story controls, constellation and content rendering.
- `favicon.svg` — simple monogram favicon.
- `cv.pdf` — add Victoria's downloadable CV here.
- `assets/` — place optimized photographs, diagrams, screenshots and other media here, then reference them using relative paths such as `./assets/research-plot.webp`.

## Editing content

1. Edit the short homepage copy in `index.html`. Replace bracketed editable text. Turn each contact placeholder into a link only after adding its real email or profile URL; use HTTPS for profile destinations and omit any link that should not be public.
2. Edit `content.js` for project descriptions, methods, research questions, results, publications and community reflections. Each project object is keyed by a stable `id`; do not change an ID unless you also update the matching project links and references.
3. Add publication records to `publications.conference`, `publications.preprint`, `publications.accepted` or `publications.ongoing`. Fill in authors, title, date, venue, status, contribution and a DOI or paper URL when available. Keep work-in-progress clearly labelled.
4. Add only verified community impact metrics; omit `impact` if none is available. Community entries accept an optional `photo` path/URL and descriptive `photoAlt`; otherwise, the page shows a clearly labelled photo placeholder. Obtain permission before publishing identifiable photographs or participant data.
5. Replace visual placeholders with optimized files in `assets/`. Replace the homepage `.portrait-placeholder` figure with an `<img>` using the approved portrait file and descriptive `alt` text; add `alt` text to other meaningful images too.
6. Add the CV as `cv.pdf`, or update the CV links in both HTML files if it uses another filename.

The `data-edit` attributes in `index.html` label editable homepage copy. They are cues for editing in place; `content.js` stores the repeatable project, publication and community entries.

## Project studies and research-group connections

The shared case-study template has sections for motivation, research questions, contributions, methods, system architecture, results, limitations, reflections, future directions and resources. Update the matching project in `content.js`; the page is populated from the `?id=` value and uses each project’s `tone` for a distinct visual treatment. Each project includes a “Research connections” prompt. The “Relevance to my prospective research groups” section is optional and appears only when that project has an `alignmentGroups` array. Add objects with `name`, `themes`, `connection`, `extension`, optional `url`, and optional `references: [{ label, url }]`; for example: `alignmentGroups: [{ name: "Personal Robots", themes: "[verified themes]", connection: "[your explanation]", extension: "[your idea]", url: "", references: [{ label: "[paper title]", url: "" }] }]`. Use only verified group pages and papers, write all alignment explanations yourself, and omit the array for projects with no relevant connection. Personal Robots is an available group name, not a claim of completed robotics work.

## Animation and accessibility

The homepage character is a lightweight CSS illustration with a short four-scene loop. Visitors can pause, replay or choose a scene. Reduced-motion preferences disable autoplay; visitors can explicitly choose Play to opt in to animation. The constellation nodes work with keyboard focus and click; a separate list of interest buttons appears on narrow screens. The mobile menu, skip link, semantic landmarks and accessible focus states are included.

## GitHub Pages deployment

1. Copy these static files to the root of the repository's publishing branch (the branch currently configured in GitHub Pages). Preserve the root-level `index.html` and relative asset paths.
2. Commit and push to that publishing branch using the repository's normal workflow. The existing GitHub Pages configuration should publish the files; no Node.js build command is needed.
3. In repository Settings → Pages, confirm the publishing branch and its root directory. GitHub Pages can also publish from a `/docs` folder, but then move the complete site together and keep its internal relative links valid.
4. Open the public URL and check the home page, each project page, mobile navigation and downloadable CV.

`noindex, nofollow, noarchive` is set on both HTML pages for search-engine guidance; it is not access control, and crawlers may not honor it. GitHub Pages serves public files, so do not put confidential materials in this repository.
