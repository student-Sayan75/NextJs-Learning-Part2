"use client";
import { UserButton, Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMainContext } from "@/context/ThemeContext";

export default function Header() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/view-posts?search=${encodeURIComponent(query)}`);
  };

  const { theme, toggleTheme } = useMainContext();
  return (
    <header className="sticky top-0 z-50 flex w-full items-center gap-2 bg-background/80 px-3 py-3 shadow-sm backdrop-blur-2xl sm:gap-3 sm:px-6">
      <Show when="signed-in">
        {/* App logo and name that navigates to the home page */}
        <h1
          className="shrink-0 cursor-pointer whitespace-nowrap text-2xl font-bold text-gray-800 transition hover:text-blue-600"
          onClick={() => {
            router.push("/");
          }}
        >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC4FPdp7A-lB3oWJSyQbgHvNh5Hp7HlYMBXaj65rSb5w&s=10"
            alt="Logo"
            className="inline-block w-8 h-8 mr-2"
          />
          <span className="hidden align-middle text-xl font-bold lg:inline">
            Post App
          </span>
        </h1>
        {/* Search bar for finding posts */}
        <div className="flex w-28 shrink-0 justify-end sm:w-44 xl:w-56">
          <form
            onSubmit={(e) => handleSearch(e)}
            className="flex w-full overflow-hidden rounded-lg border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500"
          >
            <input
              type="text"
              placeholder="Search posts..."
              className="min-w-0 flex-1 px-2 py-2 focus:outline-none sm:px-3"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="submit"
              className="shrink-0 bg-blue-600 px-2 py-2 font-medium text-white transition hover:bg-blue-700 sm:px-3"
            >
              Search
            </button>
          </form>
        </div>
        {/* Navigation links for different sections of the app */}
        <nav
          aria-label="Main navigation"
          className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto whitespace-nowrap"
        >
          <Link
            href="/dashboard"
            className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            Dashboard
          </Link>
          <Link
            href="/create-post"
            className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Create Post
          </Link>

          <Link
            href="/view-posts"
            className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            View Posts
          </Link>

          <Link
            href="/users"
            className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            Users
          </Link>
          <Link
            href="/reviews"
            className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            Reviews
          </Link>
          <Link
            href="/user-db"
            className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            User DB
          </Link>
          <Link
            href="/create-user"
            className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            Create User
          </Link>
          <button
            onClick={toggleTheme}
            className="px-5 py-2 rounded-lg border border-gray-300 text-gray-800 font-medium hover:bg-gray-100 transition"
          >
            {theme}
          </button>
          <Link
            href="/my-profile"
            className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            My Profile
          </Link>
        </nav>
        <div className="flex shrink-0 items-center">
          <UserButton />
        </div>
      </Show>

      <Show when="signed-out">
        <h1 className="min-w-0 flex-1 text-lg font-bold sm:text-2xl">
          Welcome, Guest!
        </h1>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <SignInButton mode="modal" forceRedirectUrl="/dashboard">
            <button className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition">
              Log In
            </button>
          </SignInButton>
          <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
            <button className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition">
              Sign Up
            </button>
          </SignUpButton>
        </div>
      </Show>
    </header>
  );
}
