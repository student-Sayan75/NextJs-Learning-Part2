import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      <h1 className="text-2xl font-semibold text-gray-800">All Posts</h1>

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
      </nav>
    </header>
  );
}
