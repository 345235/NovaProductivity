# Contributing to Nova Productivity

Nova is developed in small, understandable milestones.

## Development setup

1. Install Node.js 22 LTS.
2. Run `npm install` in the project root.
3. Run `npm run dev` to start the web development server and Electron desktop window.

## Code guidelines

- Use TypeScript for application code.
- Prefer clear names and small, focused components.
- Keep React components in `src/`.
- Keep Electron main-process code in `electron/`.
- Explain non-obvious decisions with concise comments.
- Test changes in the development application before committing.

## Workflow

- Make focused changes.
- Use descriptive Git commit messages.
- Avoid adding dependencies unless they solve a clear problem.
- Keep the web and desktop experiences working as the project grows.
