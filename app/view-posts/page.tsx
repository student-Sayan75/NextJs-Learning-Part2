"use client";
// "use cache";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import type { Post } from "@/data/data";
import { useSearchParams } from "next/navigation";

function PostsContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") ?? "";

  const [postsData, setPostsData] = useState<Post[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          searchQuery
            ? `/api/posts?search=${encodeURIComponent(searchQuery)}`
            : "/api/posts",
        );

        if (!response.ok) {
          throw new Error("Could not load posts.");
        }

        setPostsData(await response.json());
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Could not load posts.",
        );
      }
    };

    fetchPosts();
  }, [searchQuery]);

  return (
    <main className="min-h-screen px-5 py-10 md:px-10">
      <h1 className="mb-8 mt-2 text-center text-4xl font-bold">Posts</h1>
      {error && (
        <p role="alert" className="text-center text-red-700">
          {error}
        </p>
      )}
      {!postsData && !error && (
        <p role="status" className="text-center text-gray-600">
          Loading posts...
        </p>
      )}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {postsData?.map((post) => (
          <Link
            key={post.id}
            href={`/view-posts/${post.id}`}
            className="grid h-130 grid-rows-[7fr_3fr] overflow-hidden rounded-xl bg-white text-left shadow-md transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
          >
            <img
              src={post.photo}
              alt={post.title}
              className="h-full w-full object-cover"
            />
            <div className="flex min-h-0 flex-col p-4">
              <p className="mb-2 text-sm font-medium text-gray-500">
                {post.name}
              </p>
              <h2 className="mb-2 line-clamp-2 text-lg font-bold leading-6 text-gray-900">
                {post.title}
              </h2>
              <p className="line-clamp-2 text-sm text-gray-600">
                {post.subtitle}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default function PostsPage() {
  return (
    <Suspense
      fallback={
        //design a spinner
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
        </div>
      }
    >
      <PostsContent />
    </Suspense>
  );
}
