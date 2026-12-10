# ORAX corporate website

A responsive Next.js website for ORAX's construction, development, engineering, design, and infrastructure services. The implementation uses TypeScript, Three.js through React Three Fiber, Framer Motion, GSAP, Tailwind CSS, and route-specific server-rendered metadata.

## Run locally

Use Node.js 22 or later and pnpm 11.25.0.

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

The home-page 3D scene is procedural and contains no large downloaded model. It loads on the client, follows reduced-motion settings, and has a non-WebGL fallback. Project data is stored in typed modules under `data/` so it can later be migrated to a CMS.

## Configure inquiry delivery

Contact and careers endpoints validate input and send messages through Resend only when the required environment variables are configured. Until then, submissions report that delivery is unavailable; the UI never reports a false success. No personal application or inquiry data is stored in a database.

Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_EMAIL`, and `CAREERS_EMAIL` in the deployment environment. Verify the sender domain with the email provider before production use. Careers accepts PDF, DOC, or DOCX files up to 5 MB.

Set `NEXT_PUBLIC_SITE_URL` to the approved canonical origin. The site currently uses the `https://orax.properties` domain supplied in the project brief. Add Plausible analytics only after ORAX supplies `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` and, if needed, `NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL`.

## Verified information still needed

The supplied repository was empty and contained no geometric logo, official contact information, leadership details, social profiles, project records, or verified company statistics. The website therefore uses an editable ORAX text wordmark, a leadership-information placeholder, contact/social placeholders, and portfolio entries explicitly labeled as illustrative concepts. Do not remove those labels until ORAX supplies approved real information.

## Checks

```sh
pnpm typecheck
pnpm lint
pnpm build
```

## Deploy to `orax.properties`

1. In Vercel, import `faisal0rakzai/Orax` from GitHub. Keep Next.js framework detection enabled, select Node.js 22, and use `pnpm install --frozen-lockfile` followed by `pnpm build`.
2. Configure the site and email variables listed above. Add Resend credentials only after the sender domain and destination addresses are verified. Deploy a Preview build and check its routes, forms, and metadata.
3. Ask the `orax.properties` domain owner to authorize production deployment. Then add `orax.properties` and `www.orax.properties` to the Vercel project and apply the DNS records Vercel provides.
4. Verify both hostnames in Vercel and promote the tested build to Production. This task has not connected the domain or published the website.

## Image credits

The project concept photography is sourced from free-use Unsplash and Pexels pages. Attribution and license links are recorded in `public/images/credits.md`.
