"use client";

import { useEffect, useState } from "react";
import type { Post } from "@/data/data";

export default function PostDetails({ postId }: { postId: number }) {
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/posts/${postId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Post not found.");
        }

        setPost(await response.json());
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error ? error.message : "Could not load post.",
          );
        }
      }
    };

    fetchPost();

    return () => controller.abort();
  }, [postId]);

  if (error) {
    return (
      <p role="alert" className="p-8 text-center text-red-700">
        {error}
      </p>
    );
  }

  if (!post) {
    return (
      <p role="status" className="p-8 text-center text-gray-600">
        Loading post...
      </p>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-10 md:px-10 md:py-14">
      <article className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow-md md:p-10">
        <header className="border-b border-gray-200 pb-8">
          <div className="mb-8 flex items-center gap-4">
            <img
              src={post.photo}
              alt={`${post.name}'s profile`}
              className="h-16 w-16 rounded-full object-cover"
            />
            <p className="font-semibold text-gray-800">{post.name}</p>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-7 text-gray-600">
            {post.subtitle}
          </p>
        </header>
        <div className="pt-8">
          <p className="whitespace-pre-wrap text-base leading-8 text-gray-700">
            {post.content}
          </p>
        </div>
      </article>
    </main>
  );
}
