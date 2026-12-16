# Posts App

A small posts application for practicing the Next.js 16 App Router. It supports browsing, searching, creating, editing, and deleting sample posts through pages and Route Handlers.

## Pages built while learning

**Authentication with Clerk**

![Sign up with Clerk](docs/screenshots/SignUpWithClerk.png)
**Home page** (signed in)

![Home page](docs/screenshots/home.png)

**View posts**

![Post listing](docs/screenshots/view-posts.png)
**Individual post**

![Individual post](docs/screenshots/detailed-post.png)

**Create a post**

![Create post form](docs/screenshots/create-post.png)

## Contents

0. [Pages built while learning](#pages-built-while-learning)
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
6. [Server-only code](#6-concept-of-server-only-code-using-the-server-only-package)
7. [Installing third-party packages](#7-installing-any-3rd-party-package)
8. [Client-only code](#8-concept-of-client-only-package-that-ensures-certain-modules-or-functions-are-only-included-in-client-side-bundles)
9. [Context providers](#9-concept-of-context-provider-in-nextjs)
10. [Server-side data fetching](#10-data-fetching-in-server-components-without-any-hooks)
11. [Client-side data fetching](#11-fetching-data-on-the-client-side)
12. [Sequential data fetching](#12-sequential-data-fetching)
13. [Parallel data fetching](#13-parallel-data-fetching)
14. [Request memorization](#14-request-memorization)
15. [Fetching data from a database](#15-fetching-data-from-database)
16. [Data fetching and creation](#16-data-fetching-and-creation)
17. [Creating data with a client form](#16-data-fetching-and-creation-from-client-component-using-form)
18. [Caching in Next.js](#17-concept-of-caching-in-nextjs)
19. [Authentication with Clerk](#18-authentication-with-clerk)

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

## 6. Concept of server-only code using the server-only package

The server-only package allows you to mark certain modules or functions as server-only, ensuring they are never included in client-side bundles. This is useful for code that handles sensitive operations, such as reading environment variables, accessing a database, or performing secure authentication checks. By using server-only code, you can enforce a clear separation between client and server responsibilities, enhancing security and maintainability.

For example, you might create a module that reads a secret API key from an environment variable and exports a function to fetch data from a secure API. By marking this module as server-only, you prevent the API key from being exposed to the client, while still allowing your server-side code to use it safely.

```ts
// server-only-module.ts
import { serverOnly } from "server-only";

serverOnly();

export async function fetchSecureData() {
  const apiKey = process.env.SECURE_API_KEY;
  const response = await fetch(
    `https://secure-api.example.com/data?apiKey=${apiKey}`,
  );
  return response.json();
}
```

## 7. Installing any 3rd party package

To use the server-only package or any other 3rd party package, just install it from the npm package manager, for example:

```bash
npm install server-only
```

## 8. Concept of client-only package that ensures certain modules or functions are only included in client-side bundles

This is useful for code that should not run on the server, such as browser-specific APIs, client-side state management, or UI interactions. By using client-only code, you can enforce a clear separation between client and server responsibilities, improving maintainability and avoiding potential security issues.

For example, you might create a module that manages client-side state or interacts with the browser's local storage. By marking this module as client-only, you prevent it from being included in server-side bundles, ensuring it only runs in the browser environment.

```ts
// client-only-module.ts
import { clientOnly } from "client-only";

clientOnly();

export function useClientState() {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem("state");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem("state", JSON.stringify(state));
  }, [state]);

  return [state, setState] as const;
}
```

"use client" directive also do the same job as the client-only package by marking a module as client-only. When you add `"use client"` at the top of a file, Next.js ensures that the module is only included in client-side bundles and never executed on the server. This is particularly useful for React components that rely on client-side features like hooks, browser APIs, or client-side state management.

For example:

```ts
// client-component.tsx
"use client";
import { useState, useEffect } from "react";

export default function ClientComponent() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Client-side effect");
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

## 9. Concept of context provider in Next.js

In Next.js, a context provider is used to share state or functionality across multiple components without having to pass props down manually at every level. This is particularly useful for global state management, theming, authentication, and other cross-cutting concerns.

For example, you might create a theme context to manage light and dark modes across your application:

```ts
// ThemeContext.tsx
import { createContext, useContext, useState, ReactNode } from "react";

interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
```

## 10. data fetching in server components without any hooks

In Next.js, server components allow you to fetch data directly within the component without relying on client-side hooks like `useEffect`. This enables better performance and SEO since the data is fetched on the server and sent to the client as pre-rendered HTML.

For example:

```ts
// server-component.tsx
import { Suspense } from "react";

async function fetchData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return response.json();
}

export default async function ServerComponent() {
  const data = await fetchData();

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {data.map((post: any) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
```

## 11. fetching data on the client side

directly using hooks and use this method only when you need to put interactive elements that require client-side state or effects.

For example:

```ts
// client-component.tsx
import { useEffect, useState } from "react";

export default function ClientComponent() {
  const [data, setData] = useState<any>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {data.map((post: any) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
```

## 12. sequential data fetching

Sequential data fetching refers to fetching data in a specific order, where one request depends on the result of the previous one. In Next.js server components, you can achieve this by awaiting each fetch call sequentially.

example is in the /users/page.tsx file where each photo card sequentially fetches the author details using the `Author` component.

```

```

## 13. parallel data fetching

Parallel data fetching refers to fetching multiple data sources simultaneously, rather than waiting for each one to complete sequentially. In Next.js server components, you can achieve this using `Promise.all`.

For example:

```ts
async function fetchData() {
  const postsPromise = fetch("https://jsonplaceholder.typicode.com/posts").then(
    (res) => res.json(),
  );
  const usersPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
    (res) => res.json(),
  );

  const [posts, users] = await Promise.all([postsPromise, usersPromise]);
  return { posts, users };
}
```

## 14. request memorization

Request memorization refers to caching the results of network requests to avoid redundant fetching. In Next.js server components, you can achieve this by using the `cache` option in the `fetch` function.

For example:

```ts
async function fetchData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "force-cache",
  });
  return response.json();
}
```

## 15. fetching data from database

Fetching data from a database in Next.js server components typically involves using a database client to query your database directly. This allows you to fetch data server-side without exposing your database credentials to the client.

For example, using a hypothetical database client:

```ts
import { db } from "@/lib/db";

export default async function fetchUsers() {
  const users = await db.user.findMany();
  return users;
}
```

## 16. Data fetching and creation

Data fetching and data creation in Next.js server components typically involves using a database client to interact with your database. You can fetch existing records and create new ones directly on the server side without exposing your database credentials to the client.

For example, creating a new user:

```ts
import { db } from "@/lib/db";

export default async function createUser() {
  const newUser = await db.user.create({
    data: {
      name: "New User",
      email: `newuser${Math.random().toString(36).substring(2, 8)}@example.com`,
      phone: "123-456-7890",
    },
  });
  return newUser;
}
```

## 16. Data fetching and creation from client component using form

In Next.js, you can create a client component that includes a form for creating new records. When the form is submitted, it can call an API route or server action to create the new record in the database.

For example, a simple client component for creating a new user:

```tsx
import { useState } from "react";

export default function CreateUserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/create-user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, phone }),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button type="submit">Create User</button>
    </form>
  );
}
```

## 17. concept of caching in Next.js

In a Next.js page, you can use the `"use cache"` directive at the top of your server component to enable caching for the data fetching logic within that page. This helps in reducing redundant database queries and improves the overall performance of your application.

Next.js provides built-in caching mechanisms to optimize data fetching and improve performance. You can use the `"use cache"` directive in your server components to enable caching for specific data fetching operations. This allows Next.js to cache the results of your fetch requests and serve them efficiently without repeatedly hitting the database or API.

### 17.1 in a page

For instance, consider a Next.js page that fetches and displays a list of users. By adding the `"use cache"` directive at the top of the page, you can ensure that the data fetching logic benefits from caching.

example:

```ts
"use cache";
import { db } from "@/lib/db";

export default async function fetchUsers() {
  const users = await db.user.findMany();
  return users;
}
```

**Important:** The `"use cache"` directive works well in the build mode and may not behave as expected in development mode. Therefore, always test caching behavior in the production build to ensure it functions as intended.

### 17.2 in a server component

In a server component, you can also use the `"use cache"` directive to enable caching for data fetching operations. This ensures that the fetched data is cached and reused across multiple requests, improving performance and reducing redundant database queries.

example:

```ts
"use cache";
import { db } from "@/lib/db";

export default async function UsersList() {
  const users = await db.user.findMany();
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Important:** Similar to pages, the `"use cache"` directive in server components works best in the production build. Always verify caching behavior in the production environment to ensure it functions as expected.

### 17.3 in components

In a regular React component, you can also use the `"use cache"` directive to enable caching for data fetching operations. This ensures that the fetched data is cached and reused across multiple renders, improving performance and reducing redundant API calls.

example:

```ts
"use cache";
import { db } from "@/lib/db";

export default async function UsersComponent() {
  const users = await db.user.findMany();
  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
```

**Important:** Similar to pages and server components, the `"use cache"` directive in regular components works best in the production build. Always verify caching behavior in the production environment to ensure it functions as expected.

**Note:** The `"use cache"` directive is primarily intended for server-side data fetching. Using it in client-side components may not provide the same caching benefits and could lead to unexpected behavior during development. Therefore, it is recommended to use this directive mainly in server components and pages where server-side caching can be effectively utilized.

### Summary

The `"use cache"` directive in Next.js allows you to enable caching for server-side data fetching operations. It can be used in pages, server components, and regular components to improve performance by reusing previously fetched data and reducing redundant database queries or API calls. However, it is important to note that this directive works best in the production build, and its behavior in development mode may not accurately reflect the caching behavior in production. Therefore, always test caching functionality in the production environment to ensure it works as intended. Use this directive primarily in server-side contexts to maximize its benefits.

## 18. Authentication with Clerk

# Clerk Authentication with Next.js 16

## 1. What is Clerk?

Clerk is an authentication and user management service that provides:

- User registration (Sign Up).
- User login (Sign In).
- Google authentication.
- Email verification.
- Password recovery.
- User session management.
- Authentication and authorization.

Instead of building authentication from scratch, Clerk provides ready-made components and APIs.

---

# 2. Installation and Configuration

### Install Clerk

```bash
npm install @clerk/nextjs
```

### Configure `.env.local`

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/login
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/signup

NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard
```

Development keys (`pk_test` and `sk_test`) are used during local development.

---

# 3. Configure Clerk Provider

ClerkProvider makes Clerk's authentication context available throughout your application.

### `app/layout.tsx`

```tsx
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

---

# 4. Clerk Authentication Using Modal

Clerk provides two components:

- `SignInButton`
- `SignUpButton`

Both can open authentication forms inside modals.

### Example: Header.tsx

```tsx
"use client";

import { Show, UserButton, SignInButton, SignUpButton } from "@clerk/nextjs";

export default function Header() {
  return (
    <header>
      {/* Display when user is signed in */}
      <Show when="signed-in">
        <h1>Welcome Back!</h1>

        <UserButton />
      </Show>

      {/* Display when user is signed out */}
      <Show when="signed-out">
        <h1>Welcome, Guest!</h1>

        <SignInButton mode="modal" forceRedirectUrl="/dashboard">
          <button>Login</button>
        </SignInButton>

        <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
          <button>Sign Up</button>
        </SignUpButton>
      </Show>
    </header>
  );
}
```

### What is `Show`?

`Show` conditionally renders components based on authentication status.

```tsx
<Show when="signed-in">
  <h1>User is logged in</h1>
</Show>

<Show when="signed-out">
  <h1>User is not logged in</h1>
</Show>
```

**Other useful Clerk components:**

| Component       | Purpose                                   |
| --------------- | ----------------------------------------- |
| `Show`          | Conditionally displays UI                 |
| `UserButton`    | Displays user profile and account menu    |
| `SignInButton`  | Opens login form                          |
| `SignUpButton`  | Opens registration form                   |
| `SignOutButton` | Provides logout functionality             |
| `SignedIn`      | Renders content for authenticated users   |
| `SignedOut`     | Renders content for unauthenticated users |

---

# 5. Authentication Using Separate Pages

Instead of modal authentication, you can create dedicated login and signup pages.

### Folder structure

```text
app/
 ├── login/
 │    └── [[...login]]/
 │         └── page.tsx
 │
 └── signup/
      └── [[...signup]]/
           └── page.tsx
```

### Login Page

`app/login/[[...login]]/page.tsx`

```tsx
import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignIn signUpUrl="/signup" forceRedirectUrl="/dashboard" />
    </div>
  );
}
```

### Signup Page

`app/signup/[[...signup]]/page.tsx`

```tsx
import { SignUp } from "@clerk/nextjs";

export default function SignupPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignUp signInUrl="/login" forceRedirectUrl="/dashboard" />
    </div>
  );
}
```

Clerk handles the authentication forms, validation and verification.

---

# 6. Getting the Logged-in User ID

This is one of the most important concepts.

Clerk assigns every registered user a unique and persistent `userId`.

Whenever the same user logs in again, the ID remains the same.

### Using `auth()` in Server Components

```tsx
import { auth } from "@clerk/nextjs/server";

export default async function Dashboard() {
  const { userId } = await auth();

  console.log(userId);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>User ID: {userId}</p>
    </div>
  );
}
```

### Understanding the result

| Authentication status | userId         |
| --------------------- | -------------- |
| Signed in             | Unique user ID |
| Signed out            | `null`         |

Example:

```text
Sayan  → user_abc123
Rahul  → user_xyz789
Sayan logs in again → user_abc123
```

### Important

The Clerk user ID is not automatically stored in your MongoDB or PostgreSQL database.

You need to store it yourself if you want to associate your application data with Clerk users.

For example:

```js
{
  title: "My First Blog",
  content: "Learning Next.js",
  authorId: "user_abc123"
}
```

---

# 7. Protecting Normal Pages

Suppose you have a dashboard that should only be accessible to authenticated users.

Next.js 16 uses `proxy.ts` instead of the older `middleware.ts` convention.

### `proxy.ts`

```tsx
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico)).*)",
    "/(api|trpc)(.*)",
  ],
};
```

### Protect an individual page

`app/dashboard/page.tsx`

```tsx
import { auth } from "@clerk/nextjs/server";

export default async function Dashboard() {
  await auth.protect();

  return (
    <div>
      <h1>Welcome to Dashboard!</h1>
    </div>
  );
}
```

If an unauthenticated user visits `/dashboard`, Clerk redirects them to the configured sign-in page or authentication flow.

### Alternative: Manually check authentication

```tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  return <h1>Welcome to Dashboard!</h1>;
}
```

**Difference:**

- `auth.protect()` → Clerk handles the authentication protection.
- `auth()` → Gives you authentication information so you can implement your own logic.

Use `auth.protect()` when you simply want to restrict access.

---

# 8. Protecting API Routes

Authentication is not only necessary for pages.

Your API routes must also be protected because someone can directly send requests through Postman, browser tools or another application.

### Example: Protected GET API

`app/api/posts/route.ts`

```tsx
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { message: "Unauthorized access" },
      { status: 401 },
    );
  }

  return NextResponse.json({
    message: "Authenticated successfully",
    userId,
  });
}
```

### How does it work?

1. User sends a GET request.
2. Clerk checks the authentication session.
3. If authenticated, Clerk provides the user ID.
4. If not authenticated, `userId` is `null`.
5. API returns 401 Unauthorized.

### Protecting POST APIs

Example:

```tsx
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  // Perform database operation here.
  // Associate the resource with userId.

  return NextResponse.json({
    message: "Post created successfully",
    authorId: userId,
    data: body,
  });
}
```

**Important:** Never trust a user ID supplied by the frontend for ownership. Always obtain the authenticated ID from `auth()` on the server.

---

# 9. Using User ID with MongoDB

Suppose you are creating a blogging application.

You want every post to belong to the user who created it.

### Example Mongoose Schema

```js
import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  content: {
    type: String,
    required: true,
  },

  authorId: {
    type: String,
    required: true,
  },
});

export default mongoose.models.Post || mongoose.model("Post", postSchema);
```

### Creating a post

```tsx
const { userId } = await auth();

if (!userId) {
  return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
}

const post = await Post.create({
  title: body.title,
  content: body.content,
  authorId: userId,
});
```

### Fetching only the logged-in user's posts

```js
const posts = await Post.find({
  authorId: userId,
});
```

This ensures that you retrieve posts belonging to the authenticated user.

---

# 10. Important Clerk Concepts

| Function / Component | Usage                                            |
| -------------------- | ------------------------------------------------ |
| `ClerkProvider`      | Makes Clerk available throughout the application |
| `Show`               | Conditional UI based on authentication           |
| `SignInButton`       | Opens login modal or redirects to login          |
| `SignUpButton`       | Opens registration modal or redirects to signup  |
| `UserButton`         | User profile and account controls                |
| `auth()`             | Gets authentication information on the server    |
| `auth.protect()`     | Protects server-side resources                   |
| `clerkMiddleware()`  | Initializes Clerk during request processing      |
| `userId`             | Unique ID of authenticated user                  |

---

# 11. Authentication Flow – Complete Understanding

```text
             USER VISITS WEBSITE
                     |
                     |
              Is User Signed In?
                 /       \
               YES        NO
                |          |
         Show Dashboard   Show Login
         and UserButton   and Signup
                |          |
                |       User Logs In
                |          |
                |       Clerk Verifies
                |          |
                |       Authentication
                |          |
                |       Generates Session
                |          |
                |       Provides userId
                |          |
                +----------+
                     |
                     |
               Dashboard
                     |
              auth.protect()
                     |
             Access Granted
                     |
             User Uses Website
                     |
          API Request to Server
                     |
                auth()
                     |
              Verify userId
                     |
             Database Operation
```

---

# 12. Important Security Points

1. Never expose `CLERK_SECRET_KEY` to the frontend.
2. Always protect sensitive API routes.
3. Never trust user IDs received from frontend requests.
4. Use `auth()` to identify the currently authenticated user.
5. Use `auth.protect()` to restrict access.
6. Authentication and authorization are different:
   - Authentication: Who are you?
   - Authorization: What are you allowed to access?
7. Protect Server Actions as well as API routes.
8. Validate user ownership before updating or deleting database records.

---

## Final Revision

Remember these four important things:

**1. Conditional UI:**

```tsx
<Show when="signed-in">
  <UserButton />
</Show>

<Show when="signed-out">
  <SignInButton mode="modal">
    <button>Login</button>
  </SignInButton>
</Show>
```

**2. Get User ID:**

```tsx
const { userId } = await auth();
```

**3. Protect Pages:**

```tsx
await auth.protect();
```

**4. Protect APIs:**

```tsx
const { userId } = await auth();

if (!userId) {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
```

# 13. Clerk Authentication – useUser(), currentUser() and auth()

These three functions help you access user information and authentication status in a Next.js application.

1. useUser()

- Used in: Client Components.
- Purpose: Get the logged-in user's profile information.
- Returns isLoaded, isSignedIn, and user.
- It is a React hook.
  Example:
  "use client";

```
import { useUser } from "@clerk/nextjs";

export default function Profile() {
const { isLoaded, isSignedIn, user } = useUser();

if (!isLoaded) return <p>Loading...</p>;
if (!isSignedIn) return <p>Please login</p>;

return (
<div>
<h1>{user.firstName}</h1>
<p>{user.id}</p>
<p>{user.primaryEmailAddress?.emailAddress}</p>
<img src={user.imageUrl} alt="Profile" />
</div>
);
}
```

Important properties:

- user.id – Unique user ID.
- user.firstName – First name.
- user.lastName – Last name.
- user.fullName – Full name.
- user.primaryEmailAddress – Primary email.
- user.imageUrl – Profile picture.

2. currentUser()

- Used in: Server Components, Route Handlers and Server Actions.
- Purpose: Get the complete user profile from Clerk's backend.
- It is an asynchronous function.
- Returns the user object or null if nobody is logged in.
  Example:

```tsx
import { currentUser } from "@clerk/nextjs/server";

export default async function Profile() {
  const user = await currentUser();

  if (!user) return <p>Please login</p>;

  return (
    <div>
      <h1>{user.firstName}</h1>
      <p>{user.id}</p>
      <p>{user.emailAddresses[0]?.emailAddress}</p>
    </div>
  );
}
```

Important: Use it only when you need complete user profile information. It makes a backend API call and counts towards Clerk's API rate limits.

3. auth()

- Used in: Server Components, Route Handlers and Server Actions.
- Purpose: Get authentication and session-related information.
- Mainly used to check whether a user is authenticated and identify the logged-in user.
- It is an asynchronous function.
  Example:

```tsx
import { auth } from "@clerk/nextjs/server";

export default async function Dashboard() {
  const { userId, isAuthenticated } = await auth();

  if (!isAuthenticated) {
    return <p>Please login</p>;
  }

  return <h1>Welcome, {userId}</h1>;
}
```

Important properties:

- userId – Unique ID of the logged-in user.
- isAuthenticated – Whether the user is authenticated.
- sessionId – Current session ID.
- getToken() – Gets the current session JWT.

4. Difference Between Them
   Feature useUser() currentUser() auth()
   Environment Client Server Server
   Returns User profile Complete user object Auth/session information
   Async No Yes Yes
   Main purpose Display user details Access full profile Authentication and security
   API call No backend user fetch Yes No full user fetch
5. Which One Should You Use?

- useUser() – When displaying user details in your UI, such as name, email and profile picture.
- currentUser() – When you need complete user information on the server.
- auth() – When checking authentication, protecting routes or identifying the logged-in user.
  Practical Example: Saving Blog Posts
  Suppose a logged-in user creates a blog post.

Use auth() to get the user's ID on the server:
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
const { userId } = await auth();

if (!userId) {
return Response.json(
{ error: "Unauthorized" },
{ status: 401 }
);
}

const body = await req.json();

// Save post with authorId: userId
}

Remember: Never trust a userId received from the frontend for ownership or authorization. Always get it from server-side authentication.
