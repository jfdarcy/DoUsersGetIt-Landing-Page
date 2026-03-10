"use client";

import { useState, FormEvent } from "react";

export default function NotifyForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409 || data.error?.includes("already")) {
          setStatus("success");
          setMessage("You're already on the list. We'll notify you when we're ready!");
        } else {
          setStatus("error");
          setMessage(data.error || "Something went wrong. Please try again.");
        }
        return;
      }

      setStatus("success");
      setMessage("Thanks! We'll notify you when the tools are ready.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="notify"
      className="border-t border-gray-200 bg-gray-50 px-6 py-24 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Notify me when it&apos;s ready
        </h2>
        <p className="mt-4 text-center text-gray-600">
          We&apos;ll email you when the tools are available.
        </p>
        <form onSubmit={handleSubmit} className="mt-10">
          <div className="flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={status === "loading"}
              className="min-w-0 flex-1 rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 disabled:opacity-50"
              aria-label="Email address"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-md bg-gray-900 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 disabled:opacity-50"
            >
              {status === "loading" ? "Submitting…" : "Notify me"}
            </button>
          </div>
          {message && (
            <p
              className={`mt-4 text-sm ${
                status === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
