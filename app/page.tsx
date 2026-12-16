"use client";
import Image from "next/image";
import { Show, useUser } from "@clerk/nextjs";

function Home() {
  const { user } = useUser();
  return (
    //design a beautiful landing page
    <>
      <Show when="signed-in">
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <h1 className="text-5xl font-bold mb-6">
            {" "}
            {user?.firstName ?? "Guest"}, Welcome to Our Platform
          </h1>
          <p className="text-lg mb-8">
            Discover amazing content and connect with others.
          </p>
          <a
            href="/view-posts"
            className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
          >
            Get Started
          </a>
        </div>
      </Show>
      <Show when="signed-out">
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <h1 className="text-5xl font-bold mb-6">
            Hello! Guest Welcome to Our Platform
          </h1>
          <p className="text-lg mb-8">
            Discover amazing content and connect with others.
          </p>
          <p>Please sign up/ Log In to get started.</p>
        </div>
      </Show>
    </>
  );
}
//adding a suspance fallback for loading state
import { Suspense } from "react";

export const Loading = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
  </div>
);

export default function LoadingWrapper() {
  return (
    <Suspense fallback={<Loading />}>
      <Home />
    </Suspense>
  );
}
