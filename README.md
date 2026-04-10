# 11ty-voidbox

A simple starter blog built with Eleventy 3, WebC, Vite, and Tailwind CSS v4.

## Tech Stack

- Eleventy 3
- WebC
- Vite (via Eleventy plugin)
- Tailwind CSS v4

## Project Structure

- `src/` - source files
- `src/_includes/` - layouts and reusable components
- `src/_data/` - data files and helper modules
- `_site/` - generated output (build result)

## Getting Started

Install dependencies:

```bash
bun install
```

Start the development server:

```bash
bun run dev
```

Build for production:

```bash
bun run build
```

You can also run scripts with npm if preferred:

```bash
npm run dev
npm run build
```

## Notes

- This project uses ESM (`"type": "module"`).
- Do not edit files inside `_site/` directly.
