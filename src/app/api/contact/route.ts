import { NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import { waLink } from "@/lib/whatsapp";

export async function POST(req: Request) {
  if (rateLimited(`contact:${clientIp(req)}`))
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (b.website) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(b.name);
  const email = str(b.email);
  const message = str(b.message);

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (message.length < 10 || message.length > 2000) errors.message = "Message must be 10 to 2000 characters.";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const text = `Hello Hope Institute, this is ${name} (${email}).\n${message}`;
  return NextResponse.json({ ok: true, whatsappUrl: waLink(text) });
}
