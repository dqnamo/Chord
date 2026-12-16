# Chord

An opinionated, open source component library built with Radix Colors, Tailwind CSS and Base UI primitives. Components are copy-paste: each one is a single file in `components/public/`. By [dqnamo](https://dqnamo.com).

This repo is both the library and its docs site.

## Stack

- **Next.js 16** + **React 19**
- **Tailwind CSS 4** for styling
- **Base UI** for headless primitives
- **Radix Colors** for themeable color scales
- **Phosphor Icons** and **Motion**
- **Shiki** for code highlighting on the docs site
- **Biome** for linting and formatting

## Getting started

Requires Node.js 20.9+ and pnpm (version pinned in `package.json`).

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The `/setup` page explains how to add Chord to your own project.

## Components

52 components, each with a docs page at `/components/<name>`:

- **Buttons & Actions**: Button
- **Forms & Inputs**: Autocomplete, Checkbox, CheckboxGroup, Combobox, Field, Fieldset, Form, Input, Input Group, InputOTP, Number Field, Radio Group, Select, Slider, Switch, Textarea, Toggle, Toggle Group
- **Overlays**: Alert Dialog, Context Menu, Dialog, Drawer, Dropdown Menu, Hover Card, Popover, Tooltip
- **Navigation**: Breadcrumb, Menubar, Navigation Menu, Pagination, Tabs, Text Link, Toolbar
- **Data Display**: Accordion, Avatar, Badge, Collapsible, Kbd, Meter, Table
- **Feedback**: Alert, Progress, Skeleton, Spinner, Toast
- **Layout**: AspectRatio, Button Group, Card, Item, ScrollArea, Separator

`components/public/Label.tsx` is a shared label used by the form components.

## Project structure

| Path | What's in it |
| --- | --- |
| `components/public/` | The library components |
| `components/showcases/` | Docs examples for each component |
| `helpers/` | `cn` class helper, component index, theme options, syntax highlighting |
| `styles/` | `globals.css`, `theme.css` and `colors.css` (Radix scales) |
| `app/` | Docs site routes: home, `/setup`, `/components/[slug]` |

## Theming

Chord uses two Radix Colors axes:

- **Grayscale** (backgrounds, borders, text): gray, mauve, slate, sage, olive, sand. Default: gray.
- **Accent** (interactive elements and highlights): bronze, gold, brown, orange, tomato, red, ruby, crimson, pink, plum, purple, violet, iris, indigo, blue, cyan, teal, jade, green, grass. Default: teal.

Pick colors on the homepage or `/setup`. The choice is saved in localStorage (`chord:grayscale`, `chord:accent`) and applied as `data-grayscale` / `data-accent` attributes on `<html>`. Light and dark mode use `next-themes`. Options live in `helpers/theme-options.ts`.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm start` | Serve production build |
| `pnpm lint` | Lint with Biome |
| `pnpm format` | Format with Biome |
| `pnpm check` | Lint + format check with Biome |
