import type { Metadata } from "next";
import PolicyShell from "@/components/PolicyShell";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Clear Refund & Cancellation Policy for Me-Kisan OS (Prasharam Shivappa Naik): 100% refund on pre-dispatch cancellation, 24-hour damage reporting, 5–7 business day bank refunds.",
};

export default function RefundPolicyPage() {
  return (
    <PolicyShell
      badge="Buyer Protection"
      title="Refund & Cancellation Policy"
      subtitle="Transparent cancellation, replacement, and refund rules for agricultural inputs and fresh produce orders placed on Me-Kisan OS."
    >
      <section className="rounded-2xl border border-green-200 bg-green-50/70 p-4 text-sm font-medium text-slate-800">
        Orders can be cancelled before dispatch for a full refund. Approved
        refunds are credited back to the original payment method within 5 to 7
        business days.
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-green-200 bg-green-50/70 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
            Pre-Dispatch Cancel
          </p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            100% Refund
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Cancel anytime before rider pickup/dispatch for a full refund.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
            Damage / Wrong Item
          </p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            Within 24 Hours
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Report within 24 hours of delivery for replacement or refund.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Refund Settlement
          </p>
          <p className="mt-1 text-xl font-extrabold text-slate-900">
            5–7 Business Days
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Credited automatically to the original payment method.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          1. Order Cancellation Policy
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <strong>Before Dispatch (100% Refund):</strong> Orders can be
            cancelled anytime before the item is handed over to the MK Delivery
            partner or dispatched by the Krushi Seva Kendra for a{" "}
            <strong>100% full refund</strong> with zero cancellation penalty.
          </li>
          <li>
            <strong>After Dispatch:</strong> Once an order is out for
            hyperlocal delivery, cancellation may not be possible in-app. Please
            contact our support desk immediately if you need assistance.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          2. Damaged, Expired, or Wrong Items (24-Hour Reporting Window)
        </h2>
        <p className="mt-2">
          We take product authenticity seriously. If you receive a damaged bag,
          leaking container, expired agricultural input, or wrong item/quantity,
          you must report the issue{" "}
          <strong>within 24 hours of delivery</strong> by emailing{" "}
          <a
            href={`mailto:${BUSINESS_INFO.supportEmail}`}
            className="font-semibold text-[#15803D] hover:underline"
          >
            {BUSINESS_INFO.supportEmail}
          </a>{" "}
          or via our Contact page with your Order ID and a clear photo of the
          received item and packaging.
        </p>
        <p className="mt-2">
          Upon verification with the fulfilling Krushi Seva Kendra and MK
          Delivery record, you are eligible for an immediate free replacement
          (where stock is available) or a full refund.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          3. Non-Returnable Conditions
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            Opened, partially used, or tampered seed packets, bio-fertilizers,
            or agro-chemical bottles (unless defective upon opening and reported
            within 24 hours with batch proof).
          </li>
          <li>
            Perishable fresh farm vegetable baskets after the 24-hour quality
            reporting window has elapsed.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          4. Refund Processing Timeline
        </h2>
        <p className="mt-2">
          All approved refunds are initiated promptly and processed back to the{" "}
          <strong>original payment method</strong> (UPI, Credit/Debit Card, or
          Net Banking account used during checkout via Razorpay) within{" "}
          <strong>5–7 business days</strong>, subject to standard banking
          settlement cycles. For Pay on Delivery / UPI QR orders, approved
          refunds are transferred via UPI or IMPS to your verified bank
          account within 5–7 business days.
        </p>
      </section>
    </PolicyShell>
  );
}
