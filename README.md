# csterk.dev

Personal portfolio website showcasing my work as a Front-End Developer and Product Designer.

🌐 [Check it out here!](https://www.csterk.dev)

## 🚀 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) and React 19, with TypeScript
- **UI Library**: [Chakra UI v3](https://chakra-ui.com/)
- **Content**: MDX compiled by [Velite](https://velite.js.org/), with images that sit beside each post
- **Deployment**: [Vercel](https://vercel.com/)

## 🛠️ Development

### Prerequisites

- Node.js 24 (see `.nvmrc`)
- [pnpm](https://pnpm.io/) 11. The exact version is pinned in `package.json`, so `corepack enable` picks it up

### Getting Started

1. Clone the repository:
```bash
git clone https://github.com/csterk-dev/csterk.dev.git
cd csterk.dev
```

2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint with auto-fix
- `pnpm build:dry` - Type-check without building (run `pnpm theme` first so the Chakra typings are current)
- `pnpm theme` - Generate Chakra UI theme typings
- `pnpm theme:watch` - Watch mode for theme typings

### Content

Velite compiles everything in `content/` when you run `pnpm dev` or `pnpm build`, and keeps watching in dev. It writes typed data to `.velite/` and copies images that sit beside a post to `public/static/content/`. Both are generated and git-ignored. Frontmatter is validated against the schema in `velite.config.ts`, so a missing or mistyped field fails the build.

### Adding a case study

1. Create `content/projects/<slug>.mdx`. The required frontmatter is checked at build time: `title`, `headline`, `standfirst` (25 words or fewer), `summary` (40 words or fewer), `heroImage` (`src`, `alt`, optional `maxWidth`), `facts` (3 to 6 label and value pairs), `slug`, `image` (the share card) and `tags`. The page template renders the hero, summary and facts from these fields.
2. Write the body in MDX: `##` sections, and `<Decisions>` wrapping `<Decision title image alt>` cards, with an optional `<Disclaimer>` at the end. The `##` headings feed the "On this page" outline at 1280px and wider.
3. Put images in `public/static/images/projects/<slug>/` and a 1200 by 630 share card in `public/static/images/og/<slug>.png`. Use a new filename when replacing a card, because crawlers and `next/image` cache by URL.
4. Add the study to the Work lists in `src/components/home/content.ts` with its `href`. That list also sets the order of the "Next case study" card, which loops back to the first study.

## 🎨 Design System

This project features a custom design system built with Chakra UI v3, including:

- Custom colour tokens and semantic colours
- Typography system with the Anta and Open Sans fonts
- Animation tokens for consistent motion design
- Custom component recipes for `Button`, `Card`, `Section`, and more
- Responsive design with mobile-first approach

Theme configuration can be found in `/src/theme/`. The path aliases `@constants`, `@theme`, `@utils`, `@fonts` and `@velite` are defined in `tsconfig.json`, relative to the repo root. [DESIGN.md](DESIGN.md) documents the tokens and how to use them.

## 📝 Project Structure

```
├── content/              # MDX content (projects, and writing when published)
├── velite/               # Velite plugins
├── velite.config.ts      # Content collections and their frontmatter schema
├── public/
│   └── static/          # Static assets (images, logos, vectors)
├── src/
│   ├── app/             # Next.js App Router: routes, metadata, sitemap, robots
│   ├── components/      # React components, grouped by what they are for
│   │   ├── ui/          # Shared primitives: Container, Tag, Eyebrow, ProjectLink, provider
│   │   ├── mdx/         # The MDX component map and ProjectImage
│   │   ├── layout/      # Site header and footer
│   │   ├── article/     # Writing post view and hero
│   │   ├── case-study/  # Case-study hero, blocks, outline, contact banner, next study
│   │   └── home/        # Home page sections and their copy (content.ts)
│   ├── constants/       # Site configuration
│   ├── content/         # Typed access to the compiled Velite content
│   ├── fonts/           # Font loading
│   ├── styles/          # Plain CSS for page-wide motion
│   ├── theme/           # Chakra UI theme config
│   ├── types/           # TypeScript type definitions
│   └── utils/           # Utility functions and hooks
```

## 🧰 Key Features

- Responsive design optimised for all devices
- Dark theme
- MDX case studies with a validated template, an in-page outline and a next-study card
- Custom animations and view-transition fades between pages
- SEO optimised with structured data
- Accessible UI components

## 📄 Licence

As usual, you're welcome to use this code as inspiration for your own projects - but please do not copy the code directly.

## 👤 Author

**Chris Sterkenburg**
- Website: [csterk.dev](https://www.csterk.dev)
- LinkedIn: [chris-sterkenburg](https://www.linkedin.com/in/chris-sterkenburg)
- GitHub: [@csterk-dev](https://github.com/csterk-dev)
