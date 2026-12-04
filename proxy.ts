import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token");

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile/:path*"],
};

/*proxy()	: Function executed before the matched request
NextRequest : 	Provides information about the incoming request
request.cookies.get() :	Reads the JWT cookie
NextResponse.redirect()	: Redirects the user to another page
NextResponse.next() :	Allows the request to continue
matcher :	Specifies which routes Proxy should handle */
