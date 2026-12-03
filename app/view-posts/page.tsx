"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Post } from "@/data/data";

export default function PostsPage() {
  const [postsData, setPostsData] = useState<Post[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/posts");
        if (!response.ok) {
          throw new Error("Could not load posts.");
        }
        setPostsData(await response.json());
      } catch (fetchError) {
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Could not load posts.",
        );
      }
    };

    fetchPosts();
  }, []);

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
            className="flex h-full flex-col items-center rounded-xl bg-white p-6 text-center shadow-md transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
          >
            <img
              src={post.photo}
              alt={`${post.name}'s profile`}
              className="mb-4 h-24 w-24 rounded-full object-cover"
            />
            <p className="mb-2 text-sm font-medium text-gray-500">
              {post.name}
            </p>
            <h2 className="mb-3 text-xl font-bold text-gray-900">
              {post.title}
            </h2>
            <p className="text-gray-600">{post.subtitle}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
