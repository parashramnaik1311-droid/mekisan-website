import type { Metadata } from "next";
import PolicyShell from "@/components/PolicyShell";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of Use for Me-Kisan OS (operated by Prasharam Shivappa Naik) covering user accounts, marketplace role, pricing, agricultural usage disclaimers, and Indian governing law.",
};

export default function TermsPage() {
  return (
    <PolicyShell
      badge="Legal Agreement"
      title="Terms & Conditions"
      subtitle="Terms of Use governing access to the Me-Kisan OS platform, Buyer/Seller/MK Delivery ecosystem, and agricultural e-commerce transactions."
    >
      <section>
        <h2 className="text-lg font-bold text-slate-900">
          1. Acceptance of Terms
        </h2>
        <p className="mt-2">
          <strong>{BUSINESS_INFO.brandName} is owned and operated by {BUSINESS_INFO.legalEntity}.</strong>{" "}
          These Terms &amp; Conditions constitute a binding agreement between
          you (&ldquo;User&rdquo;, &ldquo;Buyer&rdquo;, or &ldquo;Seller&rdquo;)
          and {BUSINESS_INFO.brandName}, operating in Madgaon (Margao), Goa and
          Gadhinglaj, Dist. Kolhapur, Maharashtra, India. By browsing our
          website, placing an order, or using our mobile apps, you agree to
          these Terms.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          2. Marketplace Role &amp; Verified Sellers
        </h2>
        <p className="mt-2">
          {BUSINESS_INFO.brandName} operates as a hyperlocal B2C &amp; B2B
          agricultural e-commerce marketplace connecting buyers with verified
          local Krushi Seva Kendras, agri-input retailers, and farm produce
          sellers, supported by MK Delivery logistics. Product quality,
          manufacturer warranties, and regulatory compliance of licensed inputs
          rest with the respective manufacturer and fulfilling seller, while{" "}
          {BUSINESS_INFO.brandName} facilitates transparent discovery, payment
          collection, and customer grievance resolution.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          3. User Accounts &amp; Responsibilities
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            You must be at least 18 years old and legally capable of entering
            into contracts under the Indian Contract Act, 1872.
          </li>
          <li>
            You agree to provide accurate contact, delivery address, and phone
            information so MK Delivery can complete timely dispatch.
          </li>
          <li>
            You are responsible for maintaining the confidentiality of your
            account OTPs/credentials and all orders placed through your account.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          4. Pricing, Taxes &amp; Payments
        </h2>
        <p className="mt-2">
          All product prices and delivery fees on {BUSINESS_INFO.brandName} are
          listed in Indian Rupees (INR / ₹). Prices are inclusive of applicable
          GST unless expressly specified for B2B wholesale invoices. We accept
          prepaid payments via UPI, Credit/Debit Cards, and Net Banking through
          Razorpay, as well as Pay on Delivery / UPI QR on Delivery where
          eligible. In the event of an obvious pricing error, we reserve the
          right to cancel the unshipped order and issue a full refund.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          5. Agricultural Product Usage Disclaimers
        </h2>
        <p className="mt-2">
          Seeds, bio-fertilizers, micronutrients, crop protection products,
          cattle feed, and farm equipment must be used strictly in accordance
          with the manufacturer&apos;s printed label instructions, recommended
          dosage, soil/weather conditions, and safety precautions. Crop yield
          and livestock outcomes depend on natural agro-climatic factors, soil
          health, irrigation, and farming practices beyond the control of{" "}
          {BUSINESS_INFO.brandName}. Buyers are advised to check batch numbers
          and expiry dates upon delivery.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          6. Limitation of Liability
        </h2>
        <p className="mt-2">
          To the maximum extent permitted under Indian law, the aggregate
          liability of {BUSINESS_INFO.brandName} and{" "}
          {BUSINESS_INFO.legalEntity} for any claim arising out of an order
          shall not exceed the total amount paid by the Buyer for that specific
          order.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          7. Governing Law &amp; Jurisdiction
        </h2>
        <p className="mt-2">
          These Terms &amp; Conditions are governed by and construed in
          accordance with the laws of India. Any disputes arising out of or
          relating to transactions on {BUSINESS_INFO.brandName} shall be subject
          to the exclusive jurisdiction of the competent courts in South Goa
          (Madgaon) or Kolhapur, Maharashtra, as applicable to the place of order
          fulfilment.
        </p>
      </section>
    </PolicyShell>
  );
}
