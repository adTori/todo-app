# ToriDo

*Din att-göra-lista för vardagen.*

**Created by [Victoria Friberg](https://github.com/adTori)**

A simple and responsive todo application built with Next.js and TypeScript.

## Live Demo

[Try ToriDo](https://todo-by-tori.vercel.app)

## Features

- Add new todos
- Edit existing todos
- Mark todos as completed
- Delete todos
- Filter todos by status
- Search todos
- Save todos in localStorage, so they remain after refreshing the page
- Responsive design

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Vitest
- React Testing Library

## Testing

The project uses Vitest and React Testing Library.

Run the tests:

```bash
npx vitest run
```

Run tests with coverage:

```bash
npx vitest run --coverage
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/adTori/todo-app.git
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment

Deployed with Vercel. GitHub Actions automatically runs the tests when changes are pushed to the main branch.
