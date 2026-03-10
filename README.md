# first-dev

A custom Webflow component built with React, TypeScript, and Vite. This project implements a **Badge** component that fires a confetti animation when clicked, and registers it with the Webflow Designer via `@webflow/react`.

## Component: Badge

A clickable badge button that triggers a confetti burst using `canvas-confetti`.

### Props

| Prop        | Type              | Default     | Description                              |
|-------------|-------------------|-------------|------------------------------------------|
| `text`      | `string`          | `"Hello World"` | Label displayed on the badge         |
| `variant`   | `"Light" \| "Dark"` | `"Light"` | Color scheme of the badge              |
| `emoji`     | `string`          | `"👋"`       | Emoji shape used in the confetti burst  |
| `emojiSize` | `number`          | `1`          | Scale of the emoji in the confetti      |
| `image`     | `{ src, alt }`    | —           | Optional image to display               |
| `showImage` | `boolean`         | `false`      | Whether to render the image             |

## Getting Started

### Prerequisites

- Node.js
- A Webflow account with Developer access

### Install dependencies

```bash
npm install
```

### Development

Run the local dev server:

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

### Preview production build

```bash
npm run preview
```

## Webflow Integration

The Badge component is registered as a Webflow custom component via `@webflow/react` in `src/components/Badge.webflow.tsx`. Use the Webflow CLI to serve or publish the component to the Designer.

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [canvas-confetti](https://github.com/catdad/canvas-confetti)
- [@webflow/react](https://developers.webflow.com/)
