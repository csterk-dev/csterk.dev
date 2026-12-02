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

## 🎨 Design System

This project features a custom design system built with Chakra UI v3, including:

- Custom color tokens and semantic colors
- Typography system with the Anta and Open Sans fonts
- Animation tokens for consistent motion design
- Custom component recipes for `Button`, `Card`, `Section`, and more
- Responsive design with mobile-first approach

Theme configuration can be found in `/src/theme/`. Path aliases such as `@atoms` and `@theme` are defined in `tsconfig.json`, relative to the repo root.

## 📝 Project Structure

```
├── content/              # MDX content (projects, and writing when published)
├── velite/               # Velite plugins
├── velite.config.ts      # Content collections and their frontmatter schema
├── public/
│   └── static/          # Static assets (images, logos, vectors)
├── src/
│   ├── components/      # React components
│   │   ├── atoms/       # Basic UI components
│   │   ├── molecules/   # Composite components
│   │   ├── organisms/   # Complex components
│   │   └── templates/   # Page-level content
│   ├── constants/       # Site configuration
│   ├── app/             # Next.js App Router: routes, metadata, sitemap, robots
│   ├── theme/          # Chakra UI theme config
│   ├── types/          # TypeScript type definitions
│   └── utils/          # Utility functions and hooks
```

## 🧰 Key Features

- Responsive design optimized for all devices
- Dark theme
- MDX-based project showcase
- Custom animations and transitions
- SEO optimized with structured data
- Accessible UI components

## 📄 License

As usual, you're welcome to use this code as inspiration for your own projects - but please do not copy the code directly.

## 👤 Author

**Chris Sterkenburg**
- Website: [csterk.dev](https://csterk.dev)
- LinkedIn: [chris-sterkenburg](https://www.linkedin.com/in/chris-sterkenburg)
- GitHub: [@csterk-dev](https://github.com/csterk-dev)
