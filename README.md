# Eugene Dalida — Portfolio

Portfolio of Eugene Dalida, Visual Designer & Content Creator. A static site built with Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, and Lenis.

Home page order: Hero → Case studies → Work by category → Skills → Experience → About → Contact. Each brand has its own case study, and `/resume` is a printable résumé.

## Commands

```bash
pnpm install     # install dependencies
pnpm dev         # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm build       # static export to out/
pnpm start       # serve out/
```

## Editing content

| To change | Edit |
|---|---|
| Headline, contact details, skills, tools, experience, education | `src/data/site.ts` |
| Case studies, including goal, approach, and results | `src/data/social.ts` |
| Email designs | `src/data/emailDesigns.ts` |
| Category tabs (filled automatically from the files above) | `src/data/workLibrary.ts` |
| Testimonials | `src/components/features/TestimonialsSection.tsx` |
| Navigation | `src/lib/constants.ts` |
| Colors and type | `src/app/globals.css` |

The résumé uses the same data as the home page. Education and results stay hidden until they are filled in.

## Assets

Web-ready media lives in `public/assets/` (`social/<brand>/`, `email/`, `home/`, `video-posters/`). Use WebP for images. Videos are stored with Git LFS. Raw exports go in `source-files/` and are not served.

## Deployment

Any static host works; `vercel.json` holds the Vercel settings. Set `NEXT_PUBLIC_SITE_URL` to the public address if the site is not hosted on Vercel.
