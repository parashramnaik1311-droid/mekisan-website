import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ShieldCheck, Clock } from "lucide-react";
import { BUSINESS_INFO, POLICY_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/90 text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Legal Entity */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-[#f3f4f6] shadow-xs">
                <Image
                  src="/logo.jpg"
                  alt={`${BUSINESS_INFO.brandName} logo`}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {BUSINESS_INFO.brandName}
                </h2>
                <p className="text-xs font-medium text-slate-500">
                  Operated by {BUSINESS_INFO.legalEntity}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">
                Me-Kisan OS is owned and operated by Prasharam Shivappa Naik.
              </strong>{" "}
              Hyperlocal B2C &amp; B2B Agricultural E-Commerce &amp; Marketplace
              connecting farmers and buyers with verified local agri-input
              stores and farm sellers via Me-Kisan Buyer, Me-Kisan Seller, and
              MK Delivery apps.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-[#15803D]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Razorpay Verified Merchant Architecture</span>
            </div>
          </div>

          {/* Required Pages */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Products, Services &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#our-products"
                  className="font-medium text-slate-700 transition-colors hover:text-[#15803D]"
                >
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  href="/#our-services"
                  className="font-medium text-slate-700 transition-colors hover:text-[#15803D]"
                >
                  Our Services
                </Link>
              </li>
              {POLICY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#15803D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hubs */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Operating Hubs &amp; Support
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                <span>{BUSINESS_INFO.locationsSummary}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#15803D]" />
                <a
                  href={`mailto:${BUSINESS_INFO.supportEmail}`}
                  className="font-medium text-slate-800 hover:text-[#15803D]"
                >
                  {BUSINESS_INFO.supportEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#D97706]" />
                <span>{BUSINESS_INFO.supportHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p className="font-medium text-slate-700">{BUSINESS_INFO.copyright}</p>
          <p>
            Legal Proprietor: <span className="font-semibold">{BUSINESS_INFO.legalEntity}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
