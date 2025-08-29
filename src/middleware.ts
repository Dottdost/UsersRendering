import { NextResponse, NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.url;
  if (url.includes("/api")) {
    return NextResponse.redirect(new URL("/", request.url));
  }
}

export const config = {
  matcher: "/:path*",
};
