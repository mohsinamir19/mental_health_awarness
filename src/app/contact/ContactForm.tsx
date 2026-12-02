"use client";

import { useState } from "react";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const field = "mt-1 block w-full rounded-lg border border-ink-muted bg-surface px-3 py-2 text-ink";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrors({});
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = (await res.json()) as { ok: boolean; errors?: Errors };
      if (json.ok) {
        setStatus("sent");
      } else {
        setErrors(json.errors ?? {});
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded-[12px] border border-line bg-mist-100 p-5">
        Thank you. Your message was submitted. This site is not monitored for emergencies; if you need help now,
        call or text 988.
      </p>
    );
  }

  return (
    <form action="/api/contact" method="post" onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="font-semibold">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          maxLength={100}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={field}
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-800">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="email" className="font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={200}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={field}
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-red-800">
            {errors.email}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="message" className="font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={3000}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={field}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-800">
            {errors.message}
          </p>
        )}
      </div>
      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <p role="alert" className="text-sm text-red-800">
        {status === "error" && Object.keys(errors).length === 0 ? "Something went wrong. Please try again." : ""}
      </p>
    </form>
  );
}
