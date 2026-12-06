import { NextResponse } from "next/server";
import { COOKIE, readSession } from "@/lib/auth";

export async function middleware(req) {
  const user = await readSession(req.cookies.get(COOKIE)?.value);
  if (user) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  return NextResponse.redirect(url);
}

// Protege todo salvo la página de login, su API y los recursos internos de Next.
export const config = {
  matcher: ["/((?!login|api/login|_next/static|_next/image|favicon.ico|logo.svg|brand-mark.png|brand-word.png|brand-word-dark.png).*)"],
};
