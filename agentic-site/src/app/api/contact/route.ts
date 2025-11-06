import { NextResponse } from "next/server";

const sanitize = (value: string) => value.trim();

export async function POST(request: Request) {
  const data = await request.json().catch(() => ({}));
  const name = sanitize(data.name ?? "");
  const email = sanitize(data.email ?? "");
  const company = sanitize(data.company ?? "");
  const topic = sanitize(data.topic ?? "");
  const message = sanitize(data.message ?? "");

  const errors: Record<string, string> = {};

  if (!name) {
    errors.name = "Please share your name.";
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "A valid email is required.";
  }

  if (!message || message.length < 40) {
    errors.message = "Let us know how we can help with at least 40 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ success: false, errors }, { status: 400 });
  }

  const submission = {
    name,
    email,
    company,
    topic,
    message,
    submittedAt: new Date().toISOString(),
  };

  console.info("Contact submission", submission);

  return NextResponse.json({ success: true });
}
