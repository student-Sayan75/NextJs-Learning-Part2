"use client";

import { useEffect, useState } from "react";
import type { Post } from "@/data/data";
import { useRouter } from "next/navigation";

export default function PostDetails({ postId }: { postId: number }) {
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/posts/${postId}`);

        if (!response.ok) {
          throw new Error("Post not found.");
        }

        const data = await response.json();
        setPost(data);
      } catch (err) {
        setError("Could not load post.");
      }
    };

    fetchPost();
  }, [postId]);

  if (error) return <p>{error}</p>;

  if (!post) return <p>Loading post...</p>;

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-10">
      <article className="mx-auto min-h-[800px] max-w-4xl overflow-hidden rounded-xl bg-white shadow-md">
        <img
          src={post.photo}
          alt={post.title}
          className="h-[320px] w-full object-cover"
        />

        <div className="px-6 py-8 md:px-10 md:py-10">
          <header className="border-b pb-8">
            <p className="mb-5 text-sm font-semibold text-gray-500">
              {post.name}
            </p>
            <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
            <p className="mt-4 text-lg text-gray-600">{post.subtitle}</p>
          </header>

          <div className="pt-8">
            <p className="whitespace-pre-wrap leading-8 text-gray-700">
              {post.content}
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <button
              className="mt-8 rounded-md bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
              onClick={() => router.push("/view-posts")}
            >
              ⬅️ Back to Posts
            </button>
            <div className="mt-8 flex items-center gap-4">
              <button
                className="mt-8 rounded-md bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                onClick={() => router.push(`/edit-post/${post.id}`)}
              >
                Edit Post
              </button>
              <button
                className="mt-8 rounded-md bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                onClick={() => {
                  if (confirm("Are you sure you want to delete this post?")) {
                    fetch(`/api/posts/${post.id}`, {
                      method: "DELETE",
                    }).then(() => {
                      router.push("/view-posts");
                    });
                  }
                }}
              >
                Delete Post
              </button>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
