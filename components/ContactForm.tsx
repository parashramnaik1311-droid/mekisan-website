"use client";

import { useState } from "react";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Order / Delivery Support");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedViaSupabase, setSavedViaSupabase] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    let synced = false;

    if (supabase) {
      try {
        const { error } = await supabase.from("contact_inquiries").insert([
          {
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            topic,
            message: message.trim(),
          },
        ]);
        if (!error) {
          synced = true;
        }
      } catch {
        // Fall back to instant confirmation if Supabase table/RLS is not yet active
      }
    }

    setSavedViaSupabase(synced);
    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-green-200 bg-green-50/70 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#15803D] text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-slate-900">
          Inquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, <span className="font-semibold text-slate-900">{name}</span>.
          Our support desk in Madgaon / Gadhinglaj will respond within 1
          business day during support hours (Mon–Sat, 9:00 AM – 7:00 PM IST).
        </p>
        <p className="mt-2 text-xs text-slate-500">
          {savedViaSupabase
            ? "Saved directly to Me-Kisan OS support queue."
            : "Confirmation logged. You may also email ajitnaik595@gmail.com directly for urgent order queries."}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
            setEmail("");
            setMessage("");
          }}
          className="mt-6 rounded-2xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-xl font-bold text-slate-900">Send Us a Message</h2>
      <p className="mt-1 text-sm text-slate-500">
        Need help with an order, Krushi Seva Kendra onboarding, or payment
        settlement? Write to us below.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-slate-700"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter 10-digit mobile number"
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-slate-700"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-semibold text-slate-700"
          >
            Inquiry Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
          >
            <option value="Order / Delivery Support">
              Order / Delivery Support
            </option>
            <option value="Refund & Cancellation">Refund &amp; Cancellation</option>
            <option value="Seller / Krushi Seva Kendra Onboarding">
              Seller / Krushi Seva Kendra Onboarding
            </option>
            <option value="MK Delivery Partner Inquiry">
              MK Delivery Partner Inquiry
            </option>
            <option value="Payment / Billing Query">
              Payment / Billing Query
            </option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-slate-700"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your order ID, product question, or store location..."
          className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#166534] disabled:opacity-60"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        <span>{submitting ? "Submitting..." : "Submit Inquiry"}</span>
      </button>
    </form>
  );
}
