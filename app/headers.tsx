"use client";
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
    <header className="w-full flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      <h1 className="text-2xl font-semibold text-gray-800">All Posts</h1>

      <div className="w-1/3">
        <form
          onSubmit={(e) => handleSearch(e)}
          className="flex w-full overflow-hidden rounded-lg border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500"
        >
          <input
            type="text"
            placeholder="Search posts..."
            className="min-w-0 flex-1 px-4 py-2 focus:outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="shrink-0 bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
          >
            Search
          </button>
        </form>
      </div>
      <nav className="flex items-center gap-4">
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
        <button
          onClick={toggleTheme}
          className="px-5 py-2 rounded-lg border border-gray-300 text-gray-800 font-medium hover:bg-gray-100 transition"
        >
          {theme}
        </button>
      </nav>
    </header>
  );
}
