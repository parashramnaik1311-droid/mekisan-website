import type { Metadata } from "next";
import PolicyShell from "@/components/PolicyShell";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Indian IT Act & DPDP-compliant Privacy Policy for Me-Kisan OS (operated by Prasharam Shivappa Naik).",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyShell
      badge="IT Act & DPDP Act Compliant"
      title="Privacy Policy"
      subtitle="How Me-Kisan OS collects, uses, stores, and protects personal data in compliance with the Information Technology Act, 2000 and the Digital Personal Data Protection (DPDP) Act, 2023."
    >
      <section>
        <h2 className="text-lg font-bold text-slate-900">
          1. Data Fiduciary &amp; Scope
        </h2>
        <p className="mt-2">
          This Privacy Policy governs the collection and processing of personal
          information across the <strong>{BUSINESS_INFO.brandName}</strong>{" "}
          website and mobile applications (Me-Kisan Buyer, Me-Kisan Seller, and
          MK Delivery), which are owned and operated by{" "}
          <strong>{BUSINESS_INFO.legalEntity}</strong> (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By using our platform, you
          consent to the practices described herein.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          2. Information We Collect
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <strong>Identity &amp; Contact Information:</strong> Full name,
            mobile phone number, and email address required for account
            registration, order notifications, and customer support.
          </li>
          <li>
            <strong>Delivery &amp; Location Details:</strong> Delivery address,
            PIN code, village/taluka landmarks, and optional GPS coordinates
            within our service areas (Madgaon/Margao, Goa &amp; Kolhapur /
            Gadhinglaj, Maharashtra) so MK Delivery riders can fulfil orders
            accurately.
          </li>
          <li>
            <strong>Order &amp; Transaction Metadata:</strong> Products ordered,
            invoice amounts in INR, order timestamps, and payment status
            references.
          </li>
          <li>
            <strong>Business / Seller KYC (B2B &amp; Seller Partners):</strong>{" "}
            Store name, Krushi Seva Kendra license details, GSTIN (if
            applicable), and settlement bank details for verified marketplace
            sellers.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          3. Payment Processing via Razorpay
        </h2>
        <p className="mt-2">
          Online payments (UPI, Credit/Debit Cards, and Net Banking) are
          processed securely through <strong>Razorpay Software Private Limited</strong>{" "}
          in compliance with RBI guidelines and PCI-DSS security standards.{" "}
          <strong>{BUSINESS_INFO.brandName}</strong> does not store your raw
          card numbers, CVV, UPI PIN, or net-banking passwords on our servers.
          Only tokenized transaction IDs, payment status, and settlement
          references are retained for order reconciliation and refunds.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          4. Purpose of Processing &amp; Data Sharing
        </h2>
        <p className="mt-2">We use your personal data strictly to:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            Fulfil orders with the selected verified local Krushi Seva Kendra or
            farm seller and dispatch via MK Delivery.
          </li>
          <li>
            Process payments, issue GST/tax receipts, and handle cancellations
            or refunds.
          </li>
          <li>
            Provide customer support and resolve order or delivery inquiries.
          </li>
        </ul>
        <p className="mt-2">
          We never sell your personal data to third-party advertisers. Data is
          shared strictly on a need-to-know basis with the fulfilling merchant,
          assigned MK Delivery rider, payment gateway (Razorpay), and cloud
          infrastructure providers.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          5. Data Retention, Security &amp; Your DPDP Rights
        </h2>
        <p className="mt-2">
          We implement TLS/HTTPS encryption in transit and role-based access
          controls at rest. Transaction records are retained as mandated by
          applicable Indian tax and accounting laws. Under the DPDP Act, 2023,
          you have the right to access, correct, update, or request erasure of
          your personal data, or withdraw consent (subject to pending order or
          statutory obligations).
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          6. Grievance Officer &amp; Privacy Contact
        </h2>
        <p className="mt-2">
          To exercise your data rights or raise a privacy grievance, contact{" "}
          <strong>{BUSINESS_INFO.legalEntity}</strong> at{" "}
          <a
            href={`mailto:${BUSINESS_INFO.supportEmail}`}
            className="font-semibold text-[#15803D] hover:underline"
          >
            {BUSINESS_INFO.supportEmail}
          </a>{" "}
          (Support Hours: {BUSINESS_INFO.supportHours}).
        </p>
      </section>
    </PolicyShell>
  );
}
