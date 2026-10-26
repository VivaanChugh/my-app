# Vivaan Chugh — Personal Website

My personal portfolio site, built to be fast, minimal, and easy to keep up to date. It showcases my experience, projects, and skills as a Computer Engineering student at the University of Waterloo.

🔗 **Live:** [vivaanchugh.me](https://vivaanchugh.me)

## Features

- 🌓 **Light/Dark mode** toggle with persisted theme via `next-themes`
- ⚡ **Next.js App Router** with React 19 and TypeScript
- 🎨 **Tailwind CSS v4** with a custom minimal design system
- 🧩 **shadcn/ui** component primitives (Radix UI under the hood)
- 📊 **Vercel Analytics** integration
- 📱 Fully responsive, accessible, and SEO-friendly

## Tech Stack

| Category   | Tools |
|------------|-------|
| Framework  | [Next.js](https://nextjs.org/) 16 |
| Language   | TypeScript |
| Styling    | Tailwind CSS v4, `tw-animate-css` |
| UI         | Radix UI primitives, shadcn/ui, `lucide-react` icons |
| Theming    | `next-themes` |
| Analytics  | `@vercel/analytics` |

## Project Structure

```
app/                 # App Router pages, layout, and global styles
components/          # Page sections (Hero, Experience, Projects) and UI primitives
  ui/                 # shadcn/ui component library
hooks/               # Custom React hooks
lib/                 # Utility functions
public/              # Static assets (images, logos, icons)
```

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
git clone https://github.com/VivaanChugh/my-app.git
cd my-app
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build

```bash
pnpm build
pnpm start
```

## Customization

- **Content**: Update `components/hero.tsx`, `components/experience.tsx`, and `components/projects.tsx` with your own info.
- **Theme colors**: Tweak CSS variables in `app/globals.css` under `:root` and `.dark`.
- **Logos/images**: Drop assets into the `public/` folder and reference them by path.

## Deployment

This site is deployed on [Vercel](https://vercel.com/). Pushing to `master` triggers an automatic production deployment.

## License

This project is personal and not licensed for reuse, but feel free to use it as inspiration for your own portfolio.
