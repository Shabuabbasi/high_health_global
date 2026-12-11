import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Optimistic gate only. Every admin page and server action ALSO re-checks the
// session and role on the server (lib/auth.ts requireUser).
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isLogin = pathname === "/admin/login";
  const token = req.cookies.get("hhg_session")?.value;

  let valid = false;
  const secret = process.env.SESSION_SECRET;
  if (token && secret && secret.length >= 32) {
    try {
      await jwtVerify(token, new TextEncoder().encode(secret), {
        algorithms: ["HS256"],
      });
      valid = true;
    } catch {
      valid = false;
    }
  }

  if (!valid && !isLogin) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  if (valid && isLogin) {
    return NextResponse.redirect(new URL("/admin", req.url));
  }

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/admin/:path*"],
};
