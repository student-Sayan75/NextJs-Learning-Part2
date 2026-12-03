"use client";
import { useState, type FormEvent } from "react";

export default function CreatePostsPage() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [content, setContent] = useState("");
  const [photo, setPhoto] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormMessage("");

    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, photo, title, subtitle, content }),
      });

      if (!response.ok) {
        throw new Error("Could not publish the post. Please try again.");
      }

      setFormMessage("Post published successfully.");
      setName("");
      setTitle("");
      setSubtitle("");
      setContent("");
      setPhoto("");
    } catch (error) {
      setFormMessage(
        error instanceof Error ? error.message : "Could not publish the post.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
            Content Creator
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            Create a New Post
          </h1>
          <p className="text-gray-500 mt-2">
            Share your thoughts, ideas and moments with the world.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Your Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Post Title
            </label>
            <input
              type="text"
              id="title"
              placeholder="Give your post a title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label
              htmlFor="subtitle"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Subtitle
            </label>
            <input
              type="text"
              id="subtitle"
              placeholder="Add a short summary"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label
              htmlFor="content"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Full Post
            </label>
            <textarea
              id="content"
              rows={8}
              placeholder="Write the full post here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-y focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
            <p className="text-xs text-gray-400 text-right mt-1">
              {content.length} characters
            </p>
          </div>

          <div>
            <label
              htmlFor="photo"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Photo URL
            </label>
            <input
              type="url"
              id="photo"
              placeholder="https://example.com/image.jpg"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          {photo && (
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Image Preview
              </p>
              <img
                src={photo}
                alt="Post preview"
                className="w-full h-52 object-cover rounded-xl border"
              />
            </div>
          )}

          {formMessage && (
            <p role="status" className="text-sm text-gray-700">
              {formMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-200 shadow-md"
          >
            {isSubmitting ? "Publishing..." : "Publish Post"}
          </button>
        </form>
      </div>
    </div>
  );
}
