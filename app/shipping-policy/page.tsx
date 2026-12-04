import type { Metadata } from "next";
import { Truck, Clock, IndianRupee } from "lucide-react";
import PolicyShell from "@/components/PolicyShell";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description:
    "Shipping & Delivery Policy for Me-Kisan OS: Hyperlocal same-day delivery in 2–6 hours via MK Delivery, Regional orders in 2–5 business days, delivery fee ₹0–₹50.",
};

export default function ShippingPolicyPage() {
  return (
    <PolicyShell
      badge="Fulfilment & Logistics SLA"
      title="Shipping & Delivery Policy"
      subtitle="Same-day hyperlocal agricultural fulfilment via MK Delivery and regional dispatch timelines across Goa and Maharashtra."
    >
      <section className="rounded-2xl border border-green-200 bg-green-50/70 p-4 text-sm font-medium text-slate-800">
        Hyperlocal orders via MK Delivery are delivered on the same day within
        2 to 6 hours of confirmation (orders after 6:00 PM delivered next
        morning). Regional/outstation orders are delivered within 2 to 5
        business days.
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-green-200 bg-green-50/70 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#15803D]">
            <Clock className="h-4 w-4" />
            <span>Hyperlocal (MK Delivery)</span>
          </div>
          <p className="mt-2 text-xl font-extrabold text-slate-900">
            2 to 6 Hours
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Same-day delivery on orders confirmed before 6:00 PM IST.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D97706]">
            <Truck className="h-4 w-4" />
            <span>Regional / Outstation</span>
          </div>
          <p className="mt-2 text-xl font-extrabold text-slate-900">
            2 to 5 Business Days
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Dispatched within 24 hours of order confirmation.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <IndianRupee className="h-4 w-4" />
            <span>Delivery Charges</span>
          </div>
          <p className="mt-2 text-xl font-extrabold text-slate-900">
            ₹0 to ₹50
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Calculated transparently at checkout by distance &amp; order value.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          1. Hyperlocal Orders (via MK Delivery)
        </h2>
        <p className="mt-2">
          Orders placed within our active hyperlocal service zones—including{" "}
          <strong>Madgaon (Margao), South Goa</strong> and{" "}
          <strong>Kolhapur / Gadhinglaj, Maharashtra</strong>—are fulfilled
          directly by our local <strong>MK Delivery</strong> fleet from the
          nearest verified Krushi Seva Kendra or farm seller.
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Same-Day Delivery Window:</strong> Delivered on the{" "}
            <strong>same day within 2 to 6 hours</strong> of order confirmation.
          </li>
          <li>
            <strong>Cutoff Time:</strong> Orders confirmed after{" "}
            <strong>6:00 PM IST</strong> are scheduled for priority delivery the{" "}
            <strong>next morning</strong>.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          2. Regional &amp; Outstation Orders
        </h2>
        <p className="mt-2">
          For agricultural equipment, bulk B2B inputs, or addresses outside our
          immediate 2–6 hour hyperlocal delivery radius, orders are{" "}
          <strong>dispatched within 24 hours</strong> of confirmation through
          regional transport partners and delivered within{" "}
          <strong>2 to 5 business days</strong>, depending on pin code
          accessibility.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          3. Delivery Charges &amp; Order Tracking
        </h2>
        <p className="mt-2">
          Standard delivery charges range from <strong>₹0 to ₹50</strong> based
          on delivery distance and total order value (for example, standard
          hyperlocal delivery is ₹30 and qualifying high-value orders may
          receive free delivery). The exact delivery charge is always displayed
          clearly on the checkout screen before payment.
        </p>
        <p className="mt-2">
          If a delivery is delayed due to severe monsoon weather, local road
          closures, or incorrect address details, our support desk (
          <a
            href={`mailto:${BUSINESS_INFO.supportEmail}`}
            className="font-semibold text-[#15803D] hover:underline"
          >
            {BUSINESS_INFO.supportEmail}
          </a>
          ) will proactively coordinate a rescheduled slot with you.
        </p>
      </section>
    </PolicyShell>
  );
}
