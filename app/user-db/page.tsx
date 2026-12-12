import React from "react";
import { io } from "next/cache";
import { PrismaClient } from "../generated/prisma/client";

async function generateUserEmail() {
  await io();
  return `newuser${Math.random().toString(36).substring(2, 8)}@example.com`;
}

async function UserDbPage() {
  const prisma = new PrismaClient();
  const email = await generateUserEmail();
  const createUser = await prisma.user.create({
    data: {
      name: "New User",
      email,
      phone: "123-456-7890",
    },
  });

  const users = await prisma.user.findMany();
  // console.log(users);
  console.log(createUser);
  return (
    //user card list in small card format
    <div className="max-w-8xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-semibold mb-4">User Database Page</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {users.map((user) => (
          <li key={user.id} className="p-4 border border-gray-300 rounded-lg">
            {user.name ?? "Unnamed"} - {user.email ?? "No Email"} -{" "}
            {user.phone ?? "No Phone"}
          </li>
        ))}
      </ul>
    </div>
  );
}

// wrapping in suspense component for server - side rendering
export default function UserDbPageWrapper() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <UserDbPage />
    </React.Suspense>
  );
}
