import { NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import { courses, getCourse } from "@/lib/courses";
import { waLink } from "@/lib/whatsapp";

const EDUCATION = ["Matric / O Level", "Intermediate / A Level", "Bachelor's", "Master's or above", "Other"];

export async function POST(req: Request) {
  if (rateLimited(`applications:${clientIp(req)}`))
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (b.website) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const programme = str(b.programme);
  const fullName = str(b.fullName);
  const phone = str(b.phone);
  const education = str(b.education);
  const source = str(b.source).slice(0, 100);
  const age = Number(b.age);

  const errors: Record<string, string> = {};
  if (!courses.some((c) => c.slug === programme)) errors.programme = "Choose a programme.";
  if (fullName.length < 2 || fullName.length > 100) errors.fullName = "Enter your full name.";
  if (!Number.isInteger(age) || age < 14 || age > 80) errors.age = "Enter a valid age.";
  if (!/^[+\d][\d\s-]{6,19}$/.test(phone)) errors.phone = "Enter a valid phone or WhatsApp number.";
  if (!EDUCATION.includes(education)) errors.education = "Choose your highest education.";
  if (b.consent !== true) errors.consent = "Consent is required to submit.";

  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const text = [
    "Hello Hope Institute, I would like to apply.",
    `Programme: ${getCourse(programme)?.name}`,
    `Name: ${fullName}`,
    `Age: ${age}`,
    `Phone: ${phone}`,
    `Education: ${education}`,
    source ? `Heard about us via: ${source}` : "",
  ].filter(Boolean).join("\n");
  return NextResponse.json({ ok: true, whatsappUrl: waLink(text) });
}
