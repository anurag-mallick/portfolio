"use client";

import { useRef, useState } from "react";
import { site } from "@/lib/site";

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
type Status = "idle" | "sending" | "sent" | "draft" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const form = useRef<HTMLFormElement>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name"));
    const email = String(data.get("email"));
    const message = String(data.get("message"));

    // Honeypot: people never see this box.
    if (data.get("botcheck")) return;

    // Without a key nothing can be delivered from here, so hand over to the
    // visitor's own email app instead of pretending the message was sent.
    if (!KEY) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("draft");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          name,
          email,
          message,
          subject: `New portfolio message from ${name}`,
          from_name: `${site.name} portfolio`,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);
      form.current?.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form ref={form} onSubmit={submit}>
      <div className="pair">
        <label htmlFor="contact-name">Name
          <input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label htmlFor="contact-email">Email
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
      </div>
      <label htmlFor="contact-message">Message
        <textarea id="contact-message" name="message" rows={5} required maxLength={3000} />
      </label>
      <input type="checkbox" name="botcheck" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn dark" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : KEY ? "Send message" : "Write email"}
      </button>
      <p className="status" role="status">
        {status === "sent" && "Your message was sent. Thank you."}
        {status === "draft" && "Your email app should open with this message ready to send. If it does not, use the address on this page."}
        {status === "error" && "The message was not sent. Your text is still here, so please try again or use the email address on this page."}
      </p>
    </form>
  );
}
