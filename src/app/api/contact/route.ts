import nodemailer from "nodemailer";
import { NextResponse, type NextRequest } from "next/server";
import { validateEnquiry, type Enquiry, type ErrorCode, type EnquiryField } from "@/lib/contact-schema";

type ApiResponse = { success: boolean; message: string; data: null; errors: Partial<Record<EnquiryField, ErrorCode>> | string[] | null };
const reply = (status: number, body: ApiResponse) => NextResponse.json(body, { status });

// ponytail: per-instance memory, so limits reset on redeploy and are not shared across serverless instances; move to Redis/KV if abuse appears.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function mailText(e: Enquiry, locale: string): string {
  return [
    `New website enquiry (${locale.toUpperCase()})`,
    "",
    `Name: ${e.firstName} ${e.lastName}`,
    `Email: ${e.email}`,
    `Company: ${e.company || "-"}`,
    `Preferred contact: ${e.preferredContact}`,
    `Phone: ${e.phone}`,
    `Skype: ${e.skype || "-"}`,
    `Subject: ${e.subject}`,
    "",
    "Requirements:",
    e.message,
  ].join("\n");
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return reply(400, { success: false, message: "invalid_request", data: null, errors: null });
  }

  // Spam traps: a hidden field humans leave empty, and a minimum time on the form.
  const startedAt = Number(body.startedAt);
  const tooFast = !Number.isFinite(startedAt) || Date.now() - startedAt < 3000;
  if ((typeof body.website === "string" && body.website !== "") || tooFast) {
    return reply(400, { success: false, message: "rejected", data: null, errors: null });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return reply(429, { success: false, message: "rate_limited", data: null, errors: null });

  const result = validateEnquiry(body);
  if (!result.ok) return reply(422, { success: false, message: "validation_failed", data: null, errors: result.errors });

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, ENQUIRY_FROM, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_FROM || !ENQUIRY_TO) {
    console.error("[contact] SMTP is not configured; enquiry not sent");
    return reply(503, { success: false, message: "unavailable", data: null, errors: null });
  }

  const locale = typeof body.locale === "string" && /^[a-z]{2}$/.test(body.locale) ? body.locale : "en";
  const e = result.data;
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 465),
      secure: SMTP_SECURE !== "false",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: ENQUIRY_FROM,
      to: ENQUIRY_TO,
      replyTo: e.email,
      subject: `Website enquiry: ${e.subject} - ${e.firstName} ${e.lastName}`.replace(/[\r\n]+/g, " "),
      text: mailText(e, locale),
    });
  } catch (error) {
    console.error("[contact] sending failed:", error instanceof Error ? error.message : "unknown error");
    return reply(502, { success: false, message: "send_failed", data: null, errors: null });
  }

  return reply(200, { success: true, message: "sent", data: null, errors: null });
}
