import { PrismaClient } from "../../generated/prisma/client";
const prisma = new PrismaClient();

// API route to handle creating a new user in the database using Prisma
// Expects a POST request with JSON body containing name, email, and phone fields
// Returns the created user as JSON response
export async function POST(req: Request) {
  const { name, email, phone } = await req.json();
  const createdUser = await prisma.user.create({
    data: { name, email, phone },
  });
  return new Response(JSON.stringify(createdUser), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
// Note: Ensure that your Prisma schema has a User model with fields: name, email, and phone.
