import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Cpu,
  FileText,
  IndianRupee,
  Package,
  Truck,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES_CATALOG,
  STATIC_PRODUCTS,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Products & Services INR Pricing",
  description:
    "Transparent INR (₹) pricing for agricultural seeds, fertilizers, crop medicines, cattle feed, sprayers, and smart farm services on Me-Kisan OS (Prasharam Shivappa Naik).",
};

export default function PricingPage() {
  return (
    <div className="bg-slate-50/50 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Title Banner */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-[#15803D]">
            <IndianRupee className="h-3.5 w-3.5" />
            <span>Transparent INR (₹) Pricing Policy</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Our Products &amp; Our Services Rate Card
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            All product prices listed by <strong>{BUSINESS_INFO.brandName}</strong>{" "}
            ({BUSINESS_INFO.legalEntity}) are denominated in Indian Rupees (INR / ₹)
            inclusive of applicable dealer taxes. Delivery and order totals are
            shown cleanly prior to Razorpay checkout.
          </p>
        </section>

        {/* Products Rate Table */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl">
              <Package className="h-5 w-5 text-[#15803D]" />
              <span>Our Products — Agricultural Inputs &amp; Vet Care</span>
            </h2>
            <Link
              href="/#our-products"
              className="rounded-xl bg-[#15803D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
            >
              Order Any Product Live →
            </Link>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-5 py-3.5">Product Name</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Pack Size</th>
                  <th className="px-5 py-3.5">Verified Seller</th>
                  <th className="px-5 py-3.5 text-right">MRP (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STATIC_PRODUCTS.map((item) => (
                  <tr key={item.id} className="hover:bg-green-50/40">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.deliveryEta}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D]">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-700">
                      {item.unitSize}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">
                      {item.sellerName}
                    </td>
                    <td className="px-5 py-3.5 text-right font-extrabold text-slate-900">
                      ₹{item.priceInr.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Services Pricing Cards */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl">
            <Cpu className="h-5 w-5 text-[#D97706]" />
            <span>Our Services &amp; Platform Fee Schedule</span>
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_CATALOG.map((srv) => (
              <div
                key={srv.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-[#D97706]">
                      {srv.badge}
                    </span>
                    <span className="text-xs font-extrabold text-[#15803D]">
                      {srv.priceLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {srv.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {srv.description}
                  </p>
                </div>
                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  {srv.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Delivery & Sample Invoice Transparency */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Truck className="h-5 w-5 text-[#15803D]" />
              <span>Checkout Charges Breakdown</span>
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li className="rounded-2xl bg-slate-50 p-3.5">
                <strong>Item MRP:</strong> Exact rate published by the verified
                Krushi Seva Kendra or Farm Collective (tax-inclusive).
              </li>
              <li className="rounded-2xl bg-slate-50 p-3.5">
                <strong>MK Hyperlocal Delivery Fee:</strong> ₹30 standard
                delivery charge for online checkout orders across Goa &amp;
                Kolhapur corridors (₹0–₹50 depending on distance &amp; pickup;
                Store Self-Pickup is ₹0).
              </li>
              <li className="rounded-2xl bg-green-50/70 p-3.5">
                <strong>Zero Hidden Surcharges:</strong> Free pre-dispatch
                cancellation with 100% refund settled in 5–7 business days.
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-green-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-3">
              <div>
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <FileText className="h-4 w-4 text-[#15803D]" />
                  <span>Sample Tax-Ready Order Invoice</span>
                </h2>
                <p className="text-xs text-slate-500">
                  {BUSINESS_INFO.brandName} ({BUSINESS_INFO.legalEntity})
                </p>
              </div>
              <span className="rounded-lg bg-green-50 px-2.5 py-1 text-xs font-bold text-[#15803D]">
                #MK-INV-2026-1042
              </span>
            </div>

            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <div className="flex justify-between">
                <span>Dairy Cattle Feed Pellet (50 kg × 1)</span>
                <span className="font-semibold">₹1,350.00</span>
              </div>
              <div className="flex justify-between">
                <span>MK Hyperlocal Delivery Fee (2–6 Hr SLA)</span>
                <span className="font-semibold">₹30.00</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-extrabold text-[#15803D]">
                <span>Total Payable (INR)</span>
                <span>₹1,380.00</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Need custom B2B bulk quotes for FPOs or nurseries?{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#15803D] underline"
              >
                Contact Support ({BUSINESS_INFO.supportEmail})
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
