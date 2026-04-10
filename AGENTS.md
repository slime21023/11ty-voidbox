# AGENTS.md

## Project Overview

- This repository is an Eleventy 3 site using WebC, the official Eleventy Vite plugin, and Tailwind CSS v4.
- Source files live under `src/` and generated output is written to `_site/`.
- The project uses ESM (`"type": "module"`) and the package manager is `bun`, but `npm run dev` and `npm run build` are available and currently used.

## Common Commands

- Install dependencies: `bun install`
- Start dev server: `bun run dev`
- Production build: `bun run build`

## Project Structure

- `src/_data/`: global or reusable data modules
- `src/_includes/components/`: shared WebC components
- `src/_includes/layouts/`: shared layouts
- `src/assets/`: static assets copied through Eleventy
- `src/tags/tag.webc`: tag page template, presentation only
- `src/tags/tag.11tydata.js`: page-specific Eleventy data bridge for the tag page
- `src/_data/tag_data.js`: reusable tag page helper/data module

## Editing Guidelines

- Keep `*.webc` files focused on presentation when possible.
- Put page-specific data, pagination, permalink, and computed values in `*.11tydata.js` files.
- Put reusable helper logic in modules under `src/_data/` when that logic is shared or intentionally centralized.
- Prefer WebC directives such as `webc:if`, `webc:for`, `@text`, and dynamic attributes over generating raw HTML strings in JavaScript.
- Preserve the existing visual style and Tailwind utility approach. Avoid unrelated refactors.

## Data Conventions

- Eleventy Data Cascade applies normally to WebC templates.
- Use same-basename `*.11tydata.js` files for template-specific data.
- Use `_data/*.js` for global or reusable modules, but avoid generic names that collide with common page data keys such as `tags`.
- For tag pages, the canonical flow is:
  - `src/_data/tag_data.js` provides reusable tag helpers
  - `src/tags/tag.11tydata.js` wires those helpers into Eleventy page data
  - `src/tags/tag.webc` renders the page

## Verification Notes

- After modifying templates or data files, run `npm run build`.
- On Windows, the Eleventy Vite step may fail with `EPERM` when renaming `_site` to `.11ty-vite` if the output directory is locked by another process. If template files have already been written before that step, treat it as an environment issue unless the rendered pages are incorrect.

## Scope

- Keep changes focused on this repository only.
- Do not edit generated files in `_site/` unless the task explicitly asks for it.