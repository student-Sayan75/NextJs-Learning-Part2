import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function Dashboard() {
  // const { isAuthenticated, userId } = await auth();

  // console.log("Authenticated:", isAuthenticated);
  // console.log("User ID:", userId);

  await auth.protect();
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p>Welcome to your dashboard.</p>
    </div>
  );
}
//adding suspense for loading state if needed in the future
export default function DashboardLoading() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard />
    </Suspense>
  );
}
