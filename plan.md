# ORAX website implementation plan

## Product scope

Build the supplied ORAX corporate website brief as a responsive Next.js App Router website in TypeScript. The site will cover the home page, company profile, all nine services, project portfolio and detail pages, government and public-sector work, private development, engineering and design, sustainability, careers, and contact. The requested brand palette, primary white background, international English content, and professional tone are fixed by the brief.

The website must not invent company registration details, leadership names, client names, offices, employee counts, revenue, certifications, licenses, government registration, contracts, or completed projects. Portfolio records will be labeled as illustrative concepts. Missing company and contact data will be visibly identified as placeholders. The repository and initialized project contain no approved ORAX logo file, so the site will use an editable ORAX text wordmark without recreating or claiming to reproduce the geometric logo. Replace it when the approved SVG is supplied.

## Technical approach

Use Next.js App Router and TypeScript for pre-rendered, crawler-readable page content and route-specific metadata. Use Tailwind CSS with a small set of reusable components and CSS tokens. Use Three.js through React Three Fiber for a custom procedural architectural hero. Dynamically load the 3D scene, provide a static/mobile fallback, support reduced motion, and keep the hero usable when WebGL is unavailable. Use Framer Motion for purposeful reveal and navigation transitions, and GSAP ScrollTrigger only for selected scroll-led detail where it adds value.

Build shared navigation, footer, CTA, service, project, breadcrumb, form, and content-section components. Store service and concept-project content in typed local data modules so the project catalogue can later move into a CMS without changing page layout. Add project category filtering and dynamic project routes. Each concept project will carry an explicit illustrative-concept status and no fabricated location, client, completion date, or delivery statistics.

Contact and careers forms will validate input on the client and server. The Next.js route handlers will be ready to send through Resend after ORAX configures the API key, sender, and destination addresses. Until these values exist, the handlers must report that delivery is not configured; they must never show a false success. The careers form will accept a size-limited PDF or DOC/DOCX attachment. Do not persist personal data in a database.

Add route-specific title, description, Open Graph and Twitter metadata, canonical URLs using the user-provided `https://orax.properties` origin, Organization/WebSite/Service structured data where appropriate, a route manifest, sitemap, robots rules, and an `.env.example`. Keep secrets out of the repository. Add analytics as an environment/configuration-ready placeholder without inventing an analytics identifier.

## Design direction

Use a restrained international architecture-editorial direction specified by the user: generous pure-white space, architectural photography and a procedural 3D scene, deep onyx typography, vibrant emerald section accents, and electric-lime markers. Use asymmetric editorial compositions and large, quiet type rather than a generic centered real-estate template.

The core principles are clarity, measured confidence, materiality, and purposeful motion. White is the primary canvas; emerald anchors key capability sections; onyx maintains contrast and institutional weight; lime is reserved for small interaction and navigation cues. Repeat fine construction-grid lines, restrained geometric corner marks, and a lime line marker as signature motifs. Keep page transitions subtle, use scroll reveals sparingly, and never make essential content dependent on animation. Use a display face such as Manrope and a highly legible sans-serif such as DM Sans, with system fallbacks.

Brand essence: a built-environment partner spanning construction, engineering, development, and infrastructure; clear, capable, forward-looking. The voice is direct, specific, and measured. Example lines: “Building the future. Engineering possibilities.” and “One coordinated approach to the built environment.”

## Project structure

- `app/`: App Router layouts, pages, metadata, API endpoints, sitemap and robots.
- `components/`: navigation, footer, forms, cards, CTA blocks, project filters and the isolated client-only 3D hero.
- `data/`: typed services and clearly labeled concept projects.
- `lib/`: site configuration, validation schemas, metadata helpers and email delivery adapter.
- `public/images/`: locally stored illustrative reference photography with source and license credits.
- `public/manus-routes.json`: complete route manifest for the preview environment.
- `plan.md` and `TODO.md`: implementation decisions and acceptance outcomes.

## Delivery

Use the initialized Webdev project for live preview and checkpointing, and copy the production-ready source into the explicitly supplied empty GitHub repository. Build and validate desktop, tablet, and mobile layouts; lint, typecheck, and production-build the code; check key routes and API failure behavior; and verify SEO files. Do not publish publicly or attach `orax.properties` until the user has supplied domain authorization and deployment configuration. Configure no live credentials in source. Keep final open items limited to user-owned inputs: approved geometric logo, verified company/contact/social details, real project records, email sender/destination and provider key, analytics ID, and domain DNS/ownership.
