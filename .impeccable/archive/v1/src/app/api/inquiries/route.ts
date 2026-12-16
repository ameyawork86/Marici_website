import { NextResponse } from "next/server";
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  if (Number(request.headers.get("content-length") || 0) > 24000)
    return NextResponse.json({ error: "Request too large" }, { status: 413 });
  const endpoint = process.env.MARICI_LEAD_API_URL;
  if (!endpoint)
    return NextResponse.json(
      { error: "Email handoff is available instead." },
      { status: 503 },
    );
  try {
    const form = await request.formData();
    if (form.get("website"))
      return NextResponse.json(
        { error: "Unable to process request" },
        { status: 422 },
      );
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const intent = String(form.get("intent") || "general");
    if (
      !name ||
      name.length > 120 ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      message.length < 20 ||
      message.length > 5000 ||
      form.get("consent") !== "on" ||
      !["general", "rfp", "expert", "startup", "partnership"].includes(intent)
    )
      return NextResponse.json(
        { error: "Please check the required fields." },
        { status: 400 },
      );
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.MARICI_LEAD_API_TOKEN
          ? { Authorization: `Bearer ${process.env.MARICI_LEAD_API_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({
        brand: "marici",
        intent,
        name,
        email,
        company: String(form.get("company") || "").slice(0, 160),
        message,
        budget:
          intent === "rfp"
            ? String(form.get("budget") || "").slice(0, 80)
            : undefined,
        ndaRequested: intent === "rfp" && form.get("nda") === "on",
        consent: {
          granted: true,
          purpose: "respond-to-inquiry",
          noticeVersion: "marici-frontend-v1",
          timestamp: new Date().toISOString(),
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!upstream.ok)
      return NextResponse.json(
        { error: "Delivery unavailable" },
        { status: 502 },
      );
    return NextResponse.json({ delivered: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Delivery unavailable" },
      { status: 502 },
    );
  }
}
