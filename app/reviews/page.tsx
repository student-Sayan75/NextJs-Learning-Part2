"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Show, useAuth } from "@clerk/nextjs";

export default function ReviewsPage() {
  const Router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();
  const [data, setdata] = useState<any>([]);

  useEffect(() => {
    console.log("Reviews page mounted");
    fetch("https://jsonplaceholder.typicode.com/comments")
      .then((response) => response.json())
      .then((data) => setdata(data));
  }, []);
  useEffect(() => {
    return () => {
      console.log("Reviews page unmounted");
    };
  }, []);

  if (!isLoaded) {
    return <p className="text-center mt-5">Loading...</p>;
  }
  return isSignedIn && isLoaded ? (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center mt-5">Reviews</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mx-10">
        {data.map((review: any) => (
          <div key={review.id} className="p-4 border rounded-lg shadow-md">
            <p className="font-semibold">{review.name}</p>
            <p className="text-gray-500">{review.body}</p>
            <p className="text-gray-500">Email: {review.email}</p>
            <button
              onClick={() => {
                Router.push(`/profile/${review.id}`);
              }}
              className="px-3 py-2 rounded-2xl bg-amber-200 text-black mt-2 cursor-pointer"
            >
              view user album and posts
            </button>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <p className="text-center mt-5">Please sign in to view reviews.</p>
  );
}

//useAuth is used to check if the user is signed in and if the authentication state is loaded before rendering the reviews page.
//The Show component conditionally renders the reviews content only when the user is signed in and the authentication state is fully loaded.
//If the user is not signed in or the authentication state is not yet loaded, a fallback message prompting the user to sign in is displayed instead.
