import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: NextRequest) {
  const token = await getToken({ req , secret: process.env.AUTH_SECRET });
  const { pathname } = req.nextUrl;

  const isProtected = 
    pathname.startsWith("/cart") ||
    pathname.startsWith("/Brands") ||
    pathname.startsWith("/shop") ||
    pathname.startsWith("/wishlist") ||
    pathname.startsWith("/Categories");

  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Bonus: Redirect authenticated users away from /login
  if (token && pathname.startsWith("/login")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/wishlist/:path*",
    "/Brands/:path*",
    "/shop/:path*",
    "/Categories/:path*",
    "/login",
  ],
};
