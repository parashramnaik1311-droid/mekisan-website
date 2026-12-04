import type { Metadata } from "next";
import { Mail, MapPin, Clock, Building2, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Me-Kisan OS (Prasharam Shivappa Naik) in Madgaon, Goa and Gadhinglaj, Dist. Kolhapur, Maharashtra. Support email: ajitnaik595@gmail.com.",
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50/50 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Customer &amp; Partner Support</span>
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Contact {BUSINESS_INFO.brandName}
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Have a question about an order, MK Delivery tracking, refunds, or
            seller onboarding? Reach out to our team directly.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
                <Building2 className="h-4 w-4 text-[#15803D]" />
                <span>Legal Entity &amp; Grievance Officer</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                <strong>{BUSINESS_INFO.brandName}</strong> is owned and operated
                by{" "}
                <strong className="text-slate-900">
                  {BUSINESS_INFO.legalEntity}
                </strong>
                .
              </p>

              <div className="mt-5 space-y-4 border-t border-slate-100 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Support Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.supportEmail}`}
                      className="font-semibold text-[#15803D] hover:underline"
                    >
                      {BUSINESS_INFO.supportEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Customer Support Hours
                    </p>
                    <p className="font-medium text-slate-800">
                      {BUSINESS_INFO.supportHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
                <MapPin className="h-4 w-4 text-[#15803D]" />
                <span>Operating Addresses</span>
              </div>
              <div className="mt-4 space-y-4">
                {BUSINESS_INFO.addresses.map((address) => (
                  <div
                    key={address.region}
                    className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                      {address.region}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {address.line1}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {address.line2}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
