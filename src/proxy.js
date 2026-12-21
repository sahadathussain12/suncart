import { NextResponse } from "next/server";

export async function proxy(request) {
  // Only /profile needs login. Products are public, so a database/auth
  // problem can never take the shop pages down.
  const hasSessionCookie = request.cookies
    .getAll()
    .some((cookie) => cookie.name.includes("session_token"));
  if (!hasSessionCookie) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }
  try {
    if (!process.env.MONGO_URI) {
      return NextResponse.redirect(new URL("/signin", request.url));
    }
    const { auth } = await import("./lib/auth");
    const session = await auth.api.getSession({
      headers: request.headers,
    });
    if (!session) {
      return NextResponse.redirect(new URL("/signin", request.url));
    }
  } catch {
    return NextResponse.redirect(new URL("/signin", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/profile"],
};
