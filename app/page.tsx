import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  Smartphone,
  Store,
  Truck,
  Sparkles,
} from "lucide-react";
import ProductCatalog from "@/components/ProductCatalog";
import { BUSINESS_INFO } from "@/lib/data";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Browse Verified Local Stores",
    description:
      "Explore genuine seeds, bio-fertilizers, cattle feed, sprayers, and fresh produce from verified Krushi Seva Kendras & farm sellers near you.",
    icon: Store,
  },
  {
    step: "02",
    title: "Pay Securely in INR",
    description:
      "Pay seamlessly using UPI, Credit/Debit Cards, or Net Banking via Razorpay, or choose UPI QR / Pay on Delivery at your doorstep.",
    icon: CreditCard,
  },
  {
    step: "03",
    title: "Same-Day MK Delivery",
    description:
      "Dedicated MK Delivery riders pick up and deliver your agricultural inputs within 2 to 6 hours directly to your farm or home.",
    icon: Truck,
  },
];

const ECOSYSTEM_APPS = [
  {
    name: "Me-Kisan Buyer",
    audience: "For Farmers & Households",
    description:
      "Browse hyperlocal Krushi Seva Kendras, compare transparent INR pricing, pay via Net Banking, UPI, or Cards, and track live MK Delivery orders.",
    badge: "Android & Web",
  },
  {
    name: "Me-Kisan Seller",
    audience: "For Krushi Seva Kendras & FPOs",
    description:
      "Manage store inventory, receive instant hyperlocal B2C & B2B orders, generate GST invoices, and get fast bank settlements.",
    badge: "Partner Portal",
  },
  {
    name: "MK Delivery",
    audience: "For Local Delivery Riders",
    description:
      "Optimized 2–6 hour rural and semi-urban dispatch routing across Madgaon, Margao, Gadhinglaj, and Kolhapur corridors.",
    badge: "Hyperlocal Fleet",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-green-50/70 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#15803D] shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                <span>
                  Serving Madgaon (Goa) &amp; Kolhapur / Gadhinglaj (Maharashtra)
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Hyperlocal Agri-Inputs &amp;{" "}
                <span className="text-[#15803D]">Farm Produce Delivery</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                <strong className="font-semibold text-slate-900">
                  {BUSINESS_INFO.brandName}
                </strong>{" "}
                connects farmers and rural buyers directly with verified local
                Krushi Seva Kendras and farm sellers—delivering authentic seeds,
                fertilizers, cattle feed, and fresh produce on the{" "}
                <span className="font-semibold text-slate-900">
                  same day within 2–6 hours via MK Delivery
                </span>
                .
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#15803D] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-green-900/10 transition-all hover:bg-[#166534] active:scale-[0.98]"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#download-app"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50"
                >
                  <Smartphone className="h-4 w-4 text-[#D97706]" />
                  <span>Download App</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                  Operated by {BUSINESS_INFO.legalEntity}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#D97706]" />
                  2–6 Hour Same-Day Dispatch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#15803D]" />
                  UPI, Cards, Net Banking &amp; POD
                </span>
              </div>
            </div>

            {/* Right-hand iOS-style Live Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                      MK Delivery Live SLA
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-slate-900">
                      Hyperlocal Agricultural Fulfilment
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 text-[#D97706]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="text-xs font-medium text-slate-600">
                      Same-Day Hyperlocal Window
                    </span>
                    <span className="text-sm font-bold text-[#15803D]">
                      2 – 6 Hours
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="text-xs font-medium text-slate-600">
                      Delivery Charges
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      ₹0 – ₹50
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="text-xs font-medium text-slate-600">
                      Accepted Payments
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      Net Banking / UPI / Cards / QR
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-green-50/80 px-4 py-3">
                    <span className="text-xs font-medium text-slate-700">
                      Verified Merchant Entity
                    </span>
                    <span className="text-xs font-bold text-[#15803D]">
                      {BUSINESS_INFO.legalEntity}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-center text-[11px] text-slate-500">
                  B2C &amp; B2B Agricultural Marketplace •{" "}
                  <Link
                    href="/shipping-policy"
                    className="font-semibold text-[#15803D] hover:underline"
                  >
                    View Shipping Policy
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
            Simple 3-Step Workflow
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            How Me-Kisan OS Works
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Built for speed, transparency, and trust across rural and semi-urban
            agricultural supply chains.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-[#15803D]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-slate-300">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Catalog Preview */}
      <section
        id="products"
        className="border-y border-slate-100 bg-slate-50/70 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                Transparent INR (₹) Pricing
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Featured Agri-Inputs &amp; Farm Produce
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Click <strong className="text-slate-900">Order Now</strong> on
                any item to pay securely in INR via Razorpay Live (Net Banking,
                UPI, Credit/Debit Cards) or UPI QR on Delivery, with ₹30 MK
                Delivery fee.
              </p>
            </div>
            <Link
              href="/refund-policy"
              className="text-xs font-semibold text-[#15803D] hover:underline"
            >
              100% Pre-Dispatch Cancellation Guarantee →
            </Link>
          </div>

          <div className="mt-8">
            <ProductCatalog />
          </div>
        </div>
      </section>

      {/* Ecosystem / Download App Section */}
      <section
        id="download-app"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-7 text-white shadow-xl sm:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <Smartphone className="h-3.5 w-3.5" />
              <span>The Me-Kisan OS App Suite</span>
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Three Connected Apps Powering Local Agriculture
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Owned and operated by {BUSINESS_INFO.legalEntity}, Me-Kisan OS
              unifies buyers, verified Krushi Seva Kendras, and MK Delivery
              partners in real time.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {ECOSYSTEM_APPS.map((app) => (
              <div
                key={app.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {app.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {app.name}
                  </h3>
                  <p className="text-xs font-medium text-amber-300">
                    {app.audience}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {app.description}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  <span>Request App Access / Onboarding</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
