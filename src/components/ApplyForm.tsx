"use client";
import { useState } from "react";
import { courses } from "@/lib/courses";

const education = ["Matric / O Level", "Intermediate / A Level", "Bachelor's", "Master's or above", "Other"];
const sources = ["", "WhatsApp", "Instagram", "Facebook", "LinkedIn", "Friend or colleague", "Search", "Other"];

export default function ApplyForm({ initial = "" }: { initial?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waUrl, setWaUrl] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const f = new FormData(e.currentTarget);
    const body = {
      programme: f.get("programme"),
      fullName: f.get("fullName"),
      age: f.get("age"),
      phone: f.get("phone"),
      education: f.get("education"),
      source: f.get("source"),
      consent: f.get("consent") === "on",
      website: f.get("website"),
    };
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setBusy(false);
    if (res.ok) return setWaUrl((await res.json()).whatsappUrl);
    const data = await res.json().catch(() => ({}));
    setErrors(data.errors ?? { form: data.error ?? "Something went wrong. Please try again." });
  }

  if (waUrl)
    return (
      <div className="ok" role="status">
        <p><strong>Details ready.</strong> Send your application to us on WhatsApp to complete it. We review applications within two working days.</p>
        <a className="btn primary" href={waUrl} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>
      </div>
    );

  return (
    <form className="stack" onSubmit={onSubmit} noValidate>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>
        Programme *
        <select name="programme" defaultValue={initial} required>
          <option value="" disabled>Select a programme</option>
          {courses.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
        {errors.programme && <span className="err">{errors.programme}</span>}
      </label>
      <label>
        Full name *
        <input name="fullName" autoComplete="name" required />
        {errors.fullName && <span className="err">{errors.fullName}</span>}
      </label>
      <label>
        Age *
        <input name="age" type="number" min={14} max={80} required />
        {errors.age && <span className="err">{errors.age}</span>}
      </label>
      <label>
        Phone / WhatsApp *
        <small>Used for fast updates.</small>
        <input name="phone" type="tel" autoComplete="tel" required />
        {errors.phone && <span className="err">{errors.phone}</span>}
      </label>
      <label>
        Highest education *
        <select name="education" defaultValue="" required>
          <option value="" disabled>Select</option>
          {education.map((e) => <option key={e}>{e}</option>)}
        </select>
        {errors.education && <span className="err">{errors.education}</span>}
      </label>
      <label>
        How did you hear about us?
        <select name="source" defaultValue="">
          {sources.map((s) => <option key={s} value={s}>{s || "Select (optional)"}</option>)}
        </select>
      </label>
      <label className="check">
        <input type="checkbox" name="consent" />
        <span>I confirm the details are accurate and consent to being contacted by email and WhatsApp.</span>
      </label>
      {errors.consent && <span className="err">{errors.consent}</span>}
      {errors.form && <span className="err">{errors.form}</span>}
      <button className="btn primary" disabled={busy}>{busy ? "Submitting..." : "Submit application"}</button>
      <small style={{ color: "var(--muted)" }}>Your details are used only to process your application and are never shared.</small>
    </form>
  );
}
