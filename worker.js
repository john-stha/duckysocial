// Ducky Social Worker: serves the static site and handles "Request a call".
// POST /api/call-request emails the request to John through Cloudflare Email Service.
// Where requests go. On the Workers Free plan this must be a verified Email Routing destination,
// so set the CALL_TO secret in Cloudflare to John's forwarding inbox; otherwise john.a@ is used.
const DEFAULT_TO = "john.a@duckysocial.com";
const FROM = "bookings@duckysocial.com";

const clean = (v, max = 200) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/call-request") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });

    let f;
    try { f = await request.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }

    // Spam trap: bots fill the hidden "website" field. Pretend it worked.
    if (clean(f.website)) return Response.json({ ok: true });

    const name = clean(f.name, 100), contact = clean(f.contact, 150), day = clean(f.day, 20),
      time = clean(f.time, 60), business = clean(f.business, 150), tz = clean(f.tz, 60);
    if (!name || !contact || !/^\d{4}-\d{2}-\d{2}$/.test(day) || !time)
      return Response.json({ ok: false, error: "missing" }, { status: 400 });

    const text = [
      "New call request from duckysocial.com",
      "",
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Business: ${business || "-"}`,
      `Preferred day: ${day}`,
      `Preferred time: ${time}`,
      `Their time zone: ${tz || "unknown"}`,
      "",
      "Reply to them to confirm a time and send the Google Meet link.",
    ].join("\n");

    const msg = { to: env.CALL_TO || DEFAULT_TO, from: FROM, subject: `Call request: ${name}${business ? " (" + business + ")" : ""}`, text };
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact)) msg.replyTo = contact;

    try {
      await env.EMAIL.send(msg);
      return Response.json({ ok: true });
    } catch (e) {
      console.error("call-request send failed", e);
      return Response.json({ ok: false, error: "send" }, { status: 502 });
    }
  },
};
