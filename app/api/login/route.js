import { NextResponse } from "next/server";
import { COOKIE, checkUser, createSession } from "@/lib/auth";

export async function POST(req) {
  const form = await req.formData();
  const user = String(form.get("user") || "");
  const pass = String(form.get("pass") || "");
  const base = new URL(req.url);
  if (!checkUser(user, pass)) {
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.redirect(new URL("/login?error=1", base), 303);
  }
  const s = await createSession(user.trim().toLowerCase());
  const res = NextResponse.redirect(new URL("/", base), 303);
  res.cookies.set(COOKIE, s.value, { httpOnly: true, secure: base.protocol === "https:", sameSite: "lax", path: "/", maxAge: s.maxAge });
  return res;
}
