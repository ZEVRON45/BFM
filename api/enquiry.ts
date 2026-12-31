// Contact form endpoint for Vercel. Secrets come from environment variables
// (RESEND_API_KEY, CONTACT_TO_EMAIL) set in Vercel project settings or a
// local .env file — never commit real values. .env is gitignored.
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { name, email, subject, message } = req.body ?? {};
  if (!name?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email ?? "") || !message?.trim())
    return res.status(400).json({ error: "Please complete name, a valid email, and message." });
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return res.status(503).json({ error: "Contact delivery is not configured yet." });
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "Meghauli Films <onboarding@resend.dev>", to: [to], reply_to: email,
      subject: `[Meghauli Films] ${subject || "Enquiry"} — ${name}`, text: `${message}\n\n— ${name} <${email}>` }),
  });
  if (!r.ok) return res.status(502).json({ error: "That didn't send. Please try again." });
  return res.status(200).json({ ok: true });
}
