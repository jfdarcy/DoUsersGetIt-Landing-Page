"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type NotifyMeProps = {
  productSlug: string;
  productName: string;
};

type Status = "idle" | "loading" | "success" | "error";

export default function NotifyMe({ productSlug, productName }: NotifyMeProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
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
        body: JSON.stringify({
          email: email.trim(),
          product: productSlug,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409 || data.error?.includes("already")) {
          setStatus("success");
          setMessage(`You're already on the list for ${productName}.`);
        } else {
          setStatus("error");
          setMessage(data.error || "Something went wrong. Please try again.");
        }
        return;
      }

      setStatus("success");
      setMessage(`Thanks! We'll notify you when ${productName} is available.`);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="mt-8 rounded-lg border border-green-200 bg-green-50 p-6">
        <p className="font-medium text-green-900">You&apos;re on the list</p>
        <p className="mt-2 text-sm text-green-800">{message}</p>
        <Link
          href="/#tools"
          className="mt-4 inline-block text-sm font-medium text-green-900 underline underline-offset-2 hover:text-green-950"
        >
          Browse other tools
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
      <div>
        <label
          htmlFor={`notify-${productSlug}`}
          className="block text-sm font-medium text-gray-900"
        >
          Email address
        </label>
        <input
          id={`notify-${productSlug}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          disabled={status === "loading"}
          className="mt-2 block w-full rounded-md border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 disabled:opacity-50"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-md bg-gray-900 px-4 py-3 text-base font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 disabled:opacity-50"
      >
        {status === "loading" ? "Submitting…" : "Notify me when available"}
      </button>
      {message && status === "error" && (
        <p className="text-sm text-red-600">{message}</p>
      )}
      <p className="text-xs text-gray-500">
        We&apos;ll email you once when this tool launches. No spam.
      </p>
    </form>
  );
}
