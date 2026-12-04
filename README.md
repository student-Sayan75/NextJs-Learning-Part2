# Posts App

A small posts application for practicing the Next.js 16 App Router. It supports browsing, searching, creating, editing, and deleting sample posts through pages and Route Handlers.

## Contents

1. [Run the project](#1-run-the-project)
2. [Project features](#2-project-features)
3. [API routes](#3-api-routes)
4. [Learning notes](#4-learning-notes)
   1. [App Router and route files](#41-app-router-and-route-files)
   2. [Dynamic routes and params](#42-dynamic-routes-and-params)
   3. [Route Handlers and HTTP methods](#43-route-handlers-and-http-methods)
   4. [Query parameters](#44-query-parameters)
   5. [Server and Client Components](#45-server-and-client-components)
   6. [SSR, CSR, bundles, and hydration](#46-ssr-csr-bundles-and-hydration)
   7. [Suspense and streaming](#47-suspense-and-streaming)
   8. [Cookies, tokens, headers, and redirects](#48-cookies-tokens-headers-and-redirects)
   9. [Proxy](#49-proxy)
   10. [React state, effects, and forms](#410-react-state-effects-and-forms)
   11. [TypeScript and styling](#411-typescript-and-styling)
5. [Current limitations](#5-current-limitations)
6. [Build and lint](#6-build-and-lint)

## 1. Run the project

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 2. Project features

- Shared header navigation and post search.
- Post previews and individual post detail pages.
- A form for creating posts.
- API Route Handlers for reading, creating, updating, deleting, and searching posts.
- Loading and error feedback for client-side requests.
- Sample posts stored in `data/data.ts`.

## 3. API routes

| Method   | Route             | Purpose                                                     |
| -------- | ----------------- | ----------------------------------------------------------- |
| `GET`    | `/api/posts`      | Return posts; accepts an optional `search` query parameter. |
| `POST`   | `/api/posts`      | Add a post to the in-memory data array.                     |
| `GET`    | `/api/posts/[id]` | Return a post by ID, or a 404 response.                     |
| `PATCH`  | `/api/posts/[id]` | Apply supplied fields to a post.                            |
| `DELETE` | `/api/posts/[id]` | Remove a post by ID.                                        |

The `[id]` Route Handler also currently has a `POST` search example that reads `search` from the URL. The main post-list search uses `GET /api/posts?search=...`.

## 4. Learning notes

### 4.1 App Router and route files

In the App Router, folders describe URL segments. A `page.tsx` file renders a page, while a `route.ts` file defines an HTTP endpoint. For example, `app/api/posts/route.ts` handles `/api/posts`.

### 4.2 Dynamic routes and params

A folder such as `[id]` or `[blogId]` captures one URL segment. In this Next.js 16 project, page and Route Handler `params` are promises, so read them with `await`:

```tsx
const { id } = await params;
```

With Cache Components enabled, runtime route data must be handled in a way that allows the static shell to render. A `Suspense` boundary can provide fallback UI while a child awaits runtime params. `generateStaticParams()` can provide known parameter values for prerendering.

### 4.3 Route Handlers and HTTP methods

Route Handlers export named functions such as `GET`, `POST`, `PATCH`, and `DELETE`. They use the Web `Request` and `Response` APIs to read request data and return a response. A JSON request body can be read with `await request.json()`.

Typical uses in this app:

- `GET` reads posts.
- `POST` creates a post.
- `PATCH` updates selected fields on a post.
- `DELETE` removes a post.

### 4.4 Query parameters

Query parameters are values after `?` in a URL, such as `/api/posts?search=next`. They are different from dynamic path segments like `/api/posts/12`.

- In a Route Handler, use `new URL(request.url).searchParams` or `request.nextUrl.searchParams`.
- In a Client Component, `useSearchParams()` reads the current URL query string.
- Encode user-entered values with `encodeURIComponent()` when building a URL.

### 4.5 Server and Client Components

Components are Server Components by default in the App Router. They render on the server and their component implementation is not shipped to the browser as client-side JavaScript. They do not use browser-only APIs, event handlers, or client hooks such as `useState` and `useEffect`.

Add the `"use client"` directive at a component boundary when the component needs client-side state, effects, event handlers, or browser APIs. Client Components can still be prerendered into HTML by the server; `"use client"` does not mean “render only in the browser.”

### 4.6 SSR, CSR, bundles, and hydration

- **SSR (server-side rendering):** the server produces HTML for a request so the browser can display content without first rendering the whole UI in JavaScript.
- **CSR (client-side rendering):** JavaScript running in the browser creates or updates UI, often after client-side data fetching.
- **Hydration:** React runs the required Client Component JavaScript in the browser and connects it to the server-rendered HTML so it becomes interactive.
- **JavaScript bundle:** compiled JavaScript files requested by the browser. The browser understands HTML, CSS, and JavaScript; React is a JavaScript library, and Next.js compiles the JSX and packages the code needed for Client Components.
- **RSC (React Server Components):** the Server Component model used by the App Router. Server Components and Client Components can be composed together; Client Components provide browser-side interactivity.

In this app, the post list is a Client Component: it reads the search query, fetches posts in an effect, and updates the UI with React state.

### 4.7 Suspense and streaming

`<Suspense fallback={...}>` marks a part of the UI that can show fallback content while the enclosed work is pending. In Next.js it can support streaming, where the surrounding page can render before a slower or runtime-dependent part is ready.

Common uses include:

- A Server Component performing Suspense-compatible asynchronous work, such as awaiting data.
- A component that reads runtime route or search data and needs a fallback while that data is resolved.
- A lazily loaded component, for example one created with `React.lazy()`.

Suspense does not automatically detect every asynchronous task. For example, fetching data inside `useEffect` is not suspended by the boundary; that flow needs its own loading state. Use a boundary around the component that suspends, and choose a fallback that fits that part of the page.

### 4.8 Cookies, tokens, headers, and redirects

Cookies are values sent with HTTP requests and can be read on the server. A cookie may carry a session or token, but the server must validate the credential; checking only whether a cookie exists is not authentication. Sensitive tokens should not be exposed to client-side code unnecessarily.

Next.js server utilities such as `cookies()` and `headers()` are asynchronous in this project and should be awaited. `redirect()` from `next/navigation` can redirect from supported server contexts; a Route Handler can also return a redirect response when appropriate.

The current login and proxy code are learning examples, not production authentication: the login route uses a hardcoded flag, and the proxy checks only for the presence of a `token` cookie.

### 4.9 Proxy

In this Next.js 16 project, `proxy.ts` exports a `proxy` function that runs for requests matched by its `config.matcher`. It can inspect a request and return `NextResponse.next()` to continue or a redirect response to send the browser elsewhere.

The current example matches `/profile/:path*` and redirects when no `token` cookie is present. A real application must verify the token or session on a trusted server boundary.

### 4.10 React state, effects, and forms

- `useState` stores client-side values such as form input, fetched posts, and error state.
- `useEffect` runs client-side work after rendering, such as fetching a list of posts.
- Form submit handlers can call `preventDefault()`, validate input, send JSON with `fetch`, and report success or errors.
- Accessible links and visible loading/error messages help make navigation and requests understandable.

### 4.11 TypeScript and styling

A shared TypeScript `Post` type keeps sample data, API responses, and UI code aligned. Tailwind CSS utility classes are used for layout, spacing, responsive behavior, and visual styling.

## 5. Current limitations

Posts are stored in an in-memory array. Changes remain available only while the server process is running and are lost after it restarts. Persistent storage requires a database or another durable data store.

The login and proxy examples do not implement secure authentication or token validation.

## 6. Build and lint

```bash
npm run lint
npm run build
npm start
```
