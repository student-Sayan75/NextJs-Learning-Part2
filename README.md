# Posts App

A small posts application built while learning Next.js 16 App Router concepts. Users can browse post previews, create a post, and open a detail page to read its full content.

## Run Locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npm run build
npm start
```

## Features Implemented

- Shared header navigation for creating and viewing posts.
- Post previews with author name, photo, title, and subtitle.
- A create-post form with name, photo URL, title, subtitle, and full paragraph content.
- A post detail route that displays the full post after a preview is opened.
- API route handlers for listing, creating, and retrieving posts.
- Loading and error states for client-side post requests.
- Sample posts with longer paragraph content.

## What I've Learned

- **App Router file structure:** folders and special files such as `page.tsx` and `route.ts` define pages and API endpoints.
- **Dynamic routes:** a folder named `[id]` captures a route parameter, which can be used to fetch one post.
- **Next.js 16 route params:** dynamic `params` are promises in pages and route handlers, so they need to be awaited. With Cache Components enabled, runtime params must be read beneath a `Suspense` boundary when they are not known at build time.
- **Route handlers:** `GET` and `POST` functions can use the Web `Request` and `Response` APIs to exchange JSON data.
- **Client components:** adding `"use client"` enables React state and effects for interactive forms and browser-side fetching.
- **React state and effects:** `useState` keeps form and loading state, while `useEffect` loads post data after a client component mounts.
- **Form submission:** prevent the browser's default form submission, send the form data as JSON with `fetch`, and show success or error feedback.
- **Shared data shapes:** a TypeScript `Post` interface helps keep the sample data, API responses, list, and detail page consistent.
- **Navigation and loading UX:** links make post previews keyboard-accessible, and request states provide feedback while data loads or fails.
- **Styling:** Tailwind CSS utility classes are used to compose responsive layouts and component styling.

## API Routes

| Method | Route             | Purpose               |
| ------ | ----------------- | --------------------- |
| `GET`  | `/api/posts`      | Return all posts      |
| `POST` | `/api/posts`      | Create a post         |
| `GET`  | `/api/posts/[id]` | Return one post by ID |

## Current Limitations

Posts are stored in the in-memory array in `data/data.ts`. Newly created posts are available while the server process is running, but are lost when it restarts. A database or persistent file store would be needed to retain them.

The home page is still the default Next.js starter page; use the header's **View Posts** link to open the posts list.
