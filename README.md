# Nova Productivity

A cross-platform productivity application built with React, TypeScript and Electron.

Nova is being developed as a learning project. The goal is to build a polished application gradually while learning modern web and desktop development.

## Technology

- **TypeScript** — application logic with static types
- **React** — user interface
- **Vite** — development server and frontend build tool
- **Electron** — Windows, macOS and Linux desktop application
- **SQLite** — planned local data storage

## Requirements

- Node.js 22 LTS (or a compatible current LTS release)
- npm

## Getting started

1. Clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development application:

   ```bash
   npm run dev
   ```

This starts the Vite development server and opens Nova in an Electron desktop window.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the web development server and Electron |
| `npm run web` | Start only the web version in your browser |
| `npm run build` | Type-check and build the web application |

## Project structure

```text
NovaProductivity/
├── electron/             # Electron main process and preload
├── src/                  # React application
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Development approach

We build one small milestone at a time. The first milestones focus on JavaScript and TypeScript fundamentals, React components, and the initial Nova interface. Data persistence and additional productivity features will be introduced when the foundations are ready.
