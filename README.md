# InvestoXpert

InvestoXpert is a responsive real-estate homepage built with Next.js. It presents featured projects, market insights, awards, testimonials, and consultation calls to action.

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Poppins via `next/font`

## Setup

### Requirements

- Node.js 20.9 or later
- npm

### Install and run

```bash
cd investoxpert
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page updates automatically when you edit a file.

Only one development server can run for this project. If port 3000 is already in use, stop the existing server or start this one on another port:

```bash
npm run dev -- -p 3001
```

### Other scripts

```bash
npm run build   # create a production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Implementation approach

The homepage is a single page assembled from section components.

- `src/app/layout.tsx` loads Poppins and renders the footer on every page.
- `src/app/page.tsx` is a Server Component that renders the homepage sections in order.
- `src/app/globals.css` imports Tailwind CSS and defines the brand color `#e51a4b` as `brand`.
- `src/components/` holds one component per section.
- `public/images/` holds the photos, logos, and icons used by those sections.

Sections appear in this order: Hero, Developers, Featured Projects, Markets, Market Intelligence, Awards, Consultation, Why Us, Presence, Testimonials, Past Events, Dream Home, Values, Connect, FAQ, and Footer.

Most sections are Server Components. Interactive pieces are Client Components and use React state:

- `SearchBox` switches the Buy, Rent, and AI search tabs.
- `ProjectFilters` selects a featured-project filter.
- `Testimonials` changes the featured story.
- `PastEvents` moves through the events carousel.

The FAQ uses native `<details>` elements, so it does not need client-side JavaScript.

Section content such as projects, markets, articles, and stories is stored in local arrays inside each component and rendered with `.map()`. `ArticleCard` is shared by Market Intelligence and Awards.

Styling uses Tailwind utility classes. Layouts are mobile-first, and desktop sizes from the 1440px design are applied with `md:` and `lg:` breakpoints. Content is centered in a shared container, typically `max-w-[1152px]`.

Images and icons are rendered with a local `Image` component that outputs a plain `<img>` pointing directly to `/images/filename` in `public/images/`. SVG assets exported from the design are referenced directly. Where an exported asset already includes a control, such as the play buttons on the testimonial thumbnails, the component does not add another one on top.

## Project structure

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    Hero.tsx
    FeaturedProjects.tsx
    ...
public/
  images/
```
