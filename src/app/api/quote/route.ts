import { NextResponse } from "next/server";

import { business } from "@/data/business";

// Quote form handler. Sends the request, with photos attached, by email through Resend's HTTP API.
// Needs three environment variables before launch (set in Vercel, never committed):
//   RESEND_API_KEY   the Resend key
//   QUOTE_TO         where requests go (the intake says plasteringandtuckpointing@gmail.com)
//   QUOTE_FROM       a sender on a domain verified in Resend, e.g. "Clayton website <quotes@claytonplasteringandtuckpointing.com>"
// Until they're set, this answers 503 and the form shows call / text / email instead.

export const runtime = "nodejs";

const MAX_PHOTOS = 5;
const MAX_TOTAL = 4 * 1024 * 1024;

const clean = (v: FormDataEntryValue | null, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return NextResponse.json({ error: "The form couldn't be read. Please try again." }, { status: 400 });
  }

  // Spam trap: real visitors never see or fill this field.
  if (clean(data.get("website"))) return NextResponse.json({ ok: true });

  const name = clean(data.get("name"), 120);
  const phone = clean(data.get("phone"), 40);
  const email = clean(data.get("email"), 200);
  const address = clean(data.get("address"), 300);
  const message = clean(data.get("message"), 4000);
  if (!name || !phone || !address) {
    return NextResponse.json({ error: "Please fill in your name, phone and the address of the job." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  const files = data.getAll("photos").filter((f): f is File => typeof f === "object" && "arrayBuffer" in f && f.size > 0);
  if (files.length > MAX_PHOTOS) return NextResponse.json({ error: `Up to ${MAX_PHOTOS} photos, please.` }, { status: 400 });
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_TOTAL) return NextResponse.json({ error: "The photos are too large to send together." }, { status: 413 });
  if (files.some((f) => !f.type.startsWith("image/") && !/\.(jpe?g|png|heic|heif|webp)$/i.test(f.name))) {
    return NextResponse.json({ error: "Photos only, please." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO;
  const from = process.env.QUOTE_FROM;
  if (!key || !to || !from) {
    return NextResponse.json({ error: "not-connected" }, { status: 503 });
  }

  const attachments = await Promise.all(
    files.map(async (f, i) => ({
      filename: (f.name || `photo-${i + 1}.jpg`).replace(/[^\w.\- ]+/g, "_"),
      content: Buffer.from(await f.arrayBuffer()).toString("base64"),
    })),
  );

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email || "(not given)"],
    ["Address", address],
    ["What needs fixing", message || "(not given)"],
    ["Photos", files.length ? `${files.length} attached` : "none"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2>New estimate request from the website</h2><table>${rows
    .map(([k, v]) => `<tr><th align="left" valign="top" style="padding:4px 12px 4px 0">${esc(k)}</th><td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email || undefined,
      subject: `Estimate request: ${name}, ${address}`.slice(0, 180),
      text: `${text}\n\nSent from the ${business.name} website.`,
      html,
      attachments,
    }),
  });

  if (!res.ok) {
    // Resend's reason (no secrets in it), so a failed send shows up in the Vercel runtime logs.
    console.error("quote form: Resend refused the email", res.status, (await res.text().catch(() => "")).slice(0, 500));
    return NextResponse.json({ error: `The form couldn't send right now. Please call or text ${business.phone}.` }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
