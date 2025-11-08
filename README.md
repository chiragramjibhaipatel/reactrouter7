# React Router 7 - Bare Minimum Full-Stack App

This is a **bare minimum** React Router 7 (formerly Remix) application that shows you how all the pieces connect.

## What is React Router 7?

React Router 7 is the merger of Remix and React Router. It's a full-stack framework that gives you:
- Server-side rendering (SSR)
- File-based routing
- Data loading on the server (loaders)
- Form handling and mutations (actions)
- TypeScript support

## How Everything Connects

### 1. Entry Points (Server & Client)

**app/entry.server.tsx** - Runs on the server
- Takes incoming HTTP requests
- Renders your React app to HTML string
- Sends HTML to the browser

**app/entry.client.tsx** - Runs in the browser
- Takes the server-rendered HTML
- "Hydrates" it (makes it interactive with React)
- Handles client-side navigation

### 2. The Root Component

**app/root.tsx** - The outermost wrapper
- Provides the HTML structure (`<html>`, `<head>`, `<body>`)
- Contains special components:
  - `<Meta>` - Page metadata
  - `<Links>` - CSS and other links
  - `<Outlet>` - Where your route components render
  - `<Scripts>` - JavaScript bundles
  - `<ScrollRestoration>` - Remembers scroll position

### 3. Routes

**app/routes.ts** - Defines your URL structure
- Maps URLs to route files
- `index()` means the root path `/`

**app/routes/home.tsx** - Your actual page
- `loader()` - Runs on the SERVER before rendering
- `default export` - Your React component
- Data flows from loader → component via `loaderData`

### 4. Configuration Files

**vite.config.ts** - Build tool configuration
- Uses Vite as the bundler
- Adds React Router plugin

**react-router.config.ts** - Framework configuration
- SSR enabled
- ESM module format

**tsconfig.json** - TypeScript configuration
- Type checking settings
- Path aliases

## The Request Flow

```
1. User visits http://localhost:5173/
2. Request hits entry.server.tsx
3. React Router matches the URL to routes/home.tsx
4. loader() runs on the server (fetches data)
5. Component renders with the data
6. HTML is sent to browser
7. Browser displays the page (fast!)
8. entry.client.tsx hydrates (adds interactivity)
9. Now it's a fully interactive React app
```

## Project Structure

```
reactrouter7/
├── app/
│   ├── entry.client.tsx    # Browser entry point
│   ├── entry.server.tsx    # Server entry point
│   ├── root.tsx            # Root component
│   ├── routes.ts           # Route definitions
│   └── routes/
│       └── home.tsx        # Home page with loader
├── package.json            # Dependencies
├── tsconfig.json          # TypeScript config
├── vite.config.ts         # Vite config
└── react-router.config.ts # React Router config
```

## Running the App

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm start       # Run production server
```

## What Makes This "Full-Stack"?

Unlike traditional React apps that run only in the browser:

1. **Server-Side Rendering**: Pages render on the server first
2. **Server Data Loading**: `loader()` runs on the server (can access databases, APIs, etc.)
3. **Form Actions**: Can handle form submissions on the server (we'll add this next!)
4. **SEO Friendly**: Search engines see fully rendered HTML
5. **Fast Initial Load**: Users see content before JavaScript loads

## Next Steps to Learn

Try adding these features to understand more:

1. **Add a form with an action** - Learn server-side mutations
2. **Add another route** - Understand nested routing
3. **Add a database** - Use loaders to fetch real data
4. **Add error handling** - Use error boundaries
5. **Add authentication** - Learn sessions and cookies

Each feature builds on this foundation!
