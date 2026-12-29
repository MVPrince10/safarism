"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type FormStatus = "idle" | "sending" | "success" | "error";

const inputClass =
  "paper w-full border-[3px] border-forest bg-white px-4 py-3 text-lg text-ink placeholder:text-[#6b7260]";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
      _subject: "Safari Supermarket website: new message",
    };

    try {
      const res = await fetch(site.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Couldn't send your message. Please try again or call us.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="paper bg-amber p-7">
        <p className="font-display text-2xl">Message sent.</p>
        <p className="mt-1">Thank you. We&apos;ll write back by email.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block mb-1.5 font-semibold">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required className={inputClass} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="email" className="block mb-1.5 font-semibold">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor="message" className="block mb-1.5 font-semibold">Message</label>
        <textarea id="message" name="message" required rows={5} className={`${inputClass} resize-none`} placeholder="What are you looking for?" />
      </div>
      {status === "error" && <p role="alert" className="font-semibold text-rust">{errorMessage}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-sun paper disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
