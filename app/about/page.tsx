import type { Metadata } from "next";
import Link from "next/link";
import {
  Sprout,
  Store,
  Truck,
  Smartphone,
  ShieldCheck,
  MapPin,
  ArrowRight,
} from "lucide-react";
import PolicyShell from "@/components/PolicyShell";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Me-Kisan OS, owned and operated by Prasharam Shivappa Naik — our hyperlocal agricultural e-commerce ecosystem across Madgaon (Goa) and Kolhapur / Gadhinglaj (Maharashtra).",
};

export default function AboutPage() {
  return (
    <PolicyShell
      badge="About Me-Kisan OS"
      title="Empowering Local Agriculture Through Hyperlocal Commerce"
      subtitle="Connecting farmers, households, and B2B buyers directly with verified Krushi Seva Kendras and farm sellers across Goa and Maharashtra."
    >
      <section className="rounded-2xl border border-green-200 bg-green-50/70 p-5">
        <p className="text-sm font-semibold text-slate-900 sm:text-base">
          Legal Ownership &amp; Operator Disclosure
        </p>
        <p className="mt-1.5 text-sm text-slate-700">
          <strong>Me-Kisan OS is owned and operated by Prasharam Shivappa Naik.</strong>{" "}
          We operate as a hyperlocal B2C &amp; B2B agricultural e-commerce and
          marketplace platform headquartered across Madgaon (Margao), Goa and
          Gadhinglaj / Kolhapur, Maharashtra, India.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-slate-900">Our Mission</h2>
        <p className="mt-2">
          Farmers and agri-buyers in rural and semi-urban India frequently face
          fragmented supply chains, opaque input pricing, and multi-day travel
          delays to source genuine seeds, bio-fertilizers, crop protection
          inputs, cattle feed, and farming equipment. Me-Kisan OS solves this by
          digitizing trusted neighbourhood{" "}
          <strong>Krushi Seva Kendras</strong> and local farm collectives into a
          unified, fast-delivery marketplace.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-slate-900">
          The Me-Kisan OS Ecosystem
        </h2>
        <p className="mt-2">
          Our platform coordinates order discovery, verified payments, and
          doorstep fulfilment across three tightly integrated applications:
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#15803D] text-white">
              <Smartphone className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Me-Kisan Buyer App
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Enables farmers, dairy owners, and consumers to browse local
              inventory with transparent INR pricing, pay via UPI/Cards/Net
              Banking or Pay on Delivery, and track deliveries live.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D97706] text-white">
              <Store className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Me-Kisan Seller App
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Equips licensed Krushi Seva Kendras, agri-dealers, and verified
              farm producers to list products, accept hyperlocal B2C &amp; B2B
              orders, and manage GST-compliant billing.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Truck className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-base font-bold text-slate-900">
              MK Delivery Partner App
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Powers our hyperlocal delivery fleet for same-day (2–6 hours)
              doorstep delivery of seeds, fertilizers, cattle feed, tools, and
              farm produce.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-slate-900">
          Operating Regions &amp; Trust Standards
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {BUSINESS_INFO.addresses.map((addr) => (
            <div
              key={addr.region}
              className="rounded-2xl border border-slate-200 p-4"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#15803D]">
                <MapPin className="h-4 w-4" />
                <span>{addr.region}</span>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-slate-900">
                {addr.line1}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">{addr.line2}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
          <p className="text-xs leading-relaxed text-slate-600">
            All digital payments on Me-Kisan OS are processed in Indian Rupees
            (INR) through RBI-compliant payment gateway infrastructure
            (Razorpay), with strict seller verification and clear cancellation,
            refund, and delivery SLAs.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/#products"
          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
        >
          <Sprout className="h-4 w-4" />
          <span>Browse Products</span>
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          <span>Contact Support</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </PolicyShell>
  );
}
