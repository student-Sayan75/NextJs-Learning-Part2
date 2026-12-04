import { NextRequest } from "next/server";
import { headers } from "next/headers";
import { cookies } from "next/headers";

export async function GET(request: NextRequest) {
  //this is the way to access headers in nextjs 13 api routes
  const reqHeaders = await headers();
  const authHeader = reqHeaders.get("Authorization");

  //this is the way to access cookies in nextjs 13 api routes
  const reqCookies = await cookies();
  const themeCookie = reqCookies.get("theme");
  return new Response(
    JSON.stringify({ message: "Hello from the API route!" }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        token: authHeader || "",
        "set-cookie": "theme=light",
      },
    },
  );
}
