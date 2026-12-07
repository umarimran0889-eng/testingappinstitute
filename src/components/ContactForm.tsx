"use client";
import { useState } from "react";

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waUrl, setWaUrl] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: f.get("name"), email: f.get("email"), message: f.get("message"), website: f.get("website") }),
    });
    setBusy(false);
    if (res.ok) return setWaUrl((await res.json()).whatsappUrl);
    const data = await res.json().catch(() => ({}));
    setErrors(data.errors ?? { form: data.error ?? "Something went wrong. Please try again." });
  }

  if (waUrl)
    return (
      <div className="ok" role="status">
        <p><strong>Message ready.</strong> Send it to us on WhatsApp.</p>
        <a className="btn primary" href={waUrl} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>
      </div>
    );

  return (
    <form className="stack" onSubmit={onSubmit} noValidate>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Name *<input name="name" autoComplete="name" required />{errors.name && <span className="err">{errors.name}</span>}</label>
      <label>Email *<input name="email" type="email" autoComplete="email" required />{errors.email && <span className="err">{errors.email}</span>}</label>
      <label>Message *<textarea name="message" rows={5} required />{errors.message && <span className="err">{errors.message}</span>}</label>
      {errors.form && <span className="err">{errors.form}</span>}
      <button className="btn primary" disabled={busy}>{busy ? "Sending..." : "Send message"}</button>
    </form>
  );
}
