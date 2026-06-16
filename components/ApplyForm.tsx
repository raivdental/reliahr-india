"use client";
import { useState } from "react";

const ROLES = [
  "Dental & medical RCM",
  "Virtual admin & EA",
  "Customer support",
  "Accounting & bookkeeping",
  "Insurance & claims",
  "Real estate support",
  "Other",
];

type Status = "idle" | "sending" | "done" | "error";

export default function ApplyForm() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", role: ROLES[0], experience: "", message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  async function submit() {
    if (!form.name || !form.email) { setStatus("error"); return; }
    setStatus("sending");
    try {
      const r = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!r.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="form-done">
        <h3>Application received.</h3>
        <p>Thank you — our team will review your application and be in touch. Remember: Relia never charges candidates a fee.</p>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="field-row">
        <div className="field">
          <label>Full name *</label>
          <input value={form.name} onChange={set("name")} placeholder="Your name" />
        </div>
        <div className="field">
          <label>Email *</label>
          <input type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label>Phone / WhatsApp</label>
          <input value={form.phone} onChange={set("phone")} placeholder="+91 ..." />
        </div>
        <div className="field">
          <label>Role you&apos;re interested in</label>
          <select value={form.role} onChange={set("role")}>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label>Years of experience</label>
        <input value={form.experience} onChange={set("experience")} placeholder="e.g. 3 years in dental billing" />
      </div>
      <div className="field">
        <label>Anything else? (optional)</label>
        <textarea value={form.message} onChange={set("message")} placeholder="Tell us a little about yourself" />
      </div>
      {status === "error" && (
        <p className="form-err">Please add at least your name and email, then try again.</p>
      )}
      <button
        className="btn btn-gold"
        onClick={submit}
        disabled={status === "sending"}
        style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "15px 24px" }}
      >
        {status === "sending" ? "Sending…" : "Submit application →"}
      </button>
    </div>
  );
}
