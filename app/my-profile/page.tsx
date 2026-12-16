import { currentUser } from "@clerk/nextjs/server";
import { Suspense } from "react";

async function Profile() {
  const user = await currentUser();

  if (!user) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
      <img
        src={user.imageUrl}
        alt="Profile"
        className="rounded-full w-32 h-32 mb-4"
      />
      <h1 className="text-4xl font-bold mb-4">{user.fullName}</h1>
      <p className="text-lg mb-4">{user.primaryEmailAddress?.emailAddress}</p>
    </div>
  );
}
//suspense boundary could be added here if needed for async data fetching
export default function ProfilePage() {
  return (
    <Suspense fallback={<div>Loading profile...</div>}>
      <Profile />
    </Suspense>
  );
}
