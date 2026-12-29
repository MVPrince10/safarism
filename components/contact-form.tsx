"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Words = Record<"name" | "email" | "message" | "send" | "sending" | "sent" | "thanks" | "error", string>;

const subject = "Safari Supermarket website: new message";

/** Posts to Formspree. Without JavaScript the form still posts there by itself. */
export default function ContactForm({ words, icon, call }: { words: Words; icon: React.ReactNode; call: React.ReactNode }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(site.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") return <div className="sent" role="status"><h2>{words.sent}</h2><p>{words.thanks}</p></div>;

  return (
    <form className="write" action={site.formspreeEndpoint} method="post" onSubmit={handleSubmit}>
      <input type="hidden" name="_subject" value={subject} />
      <label htmlFor="name">{words.name}</label>
      <input id="name" name="name" type="text" required autoComplete="name" />
      <label htmlFor="email">{words.email}</label>
      <input id="email" name="email" type="email" required autoComplete="email" />
      <label htmlFor="message">{words.message}</label>
      <textarea id="message" name="message" required rows={5} />
      <div role="alert">{status === "error" && <><p className="wrong">{words.error}</p>{call}</>}</div>
      <button type="submit" className="press way" disabled={status === "sending"}>{icon}<span>{status === "sending" ? words.sending : words.send}</span></button>
    </form>
  );
}
