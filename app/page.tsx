import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  CreditCard,
  FileText,
  IndianRupee,
  MapPin,
  Package,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Tractor,
  TrendingUp,
  Truck,
} from "lucide-react";
import ProductCatalog from "@/components/ProductCatalog";
import { BUSINESS_INFO, SERVICES_CATALOG } from "@/lib/data";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Select Verified Inputs or Services",
    description:
      "Compare seeds, bio-fertilizers, crop protection, cattle feed, sprayers, or machinery & AI services from verified Krushi Seva Kendras near you.",
    icon: Store,
  },
  {
    step: "02",
    title: "Pay Transparently in INR",
    description:
      "Pay securely via Razorpay Live (Net Banking, UPI, Credit/Debit Cards) or UPI QR on Delivery with full itemized MRP + Delivery breakdown.",
    icon: CreditCard,
  },
  {
    step: "03",
    title: "2–6 Hr MK Delivery + OTP Proof",
    description:
      "Dedicated MK Delivery partners dispatch within 2–6 hours straight to your farm or home, verified with pickup/drop photo proof and a 4-digit OTP.",
    icon: Truck,
  },
];

const ECOSYSTEM_APPS = [
  {
    name: "Me-Kisan Buyer",
    audience: "For Farmers, Dairy Farms & Households",
    description:
      "Shop verified Krushi Seva Kendras, scan crop leaf diseases free with AI, track live Agmarknet Mandi rates, pay in INR via Razorpay, and track MK Delivery.",
    badge: "Android & Web",
  },
  {
    name: "Me-Kisan Seller",
    audience: "For Krushi Kendras, Nurseries & Vet Stores",
    description:
      "Digitize inventory, receive instant hyperlocal B2C & B2B prepaid/POD orders, issue GST-ready invoices, and receive fast automated bank payouts.",
    badge: "Partner Portal",
  },
  {
    name: "MK Delivery",
    audience: "For Local Delivery Partners",
    description:
      "2–6 hour hyperlocal rural & semi-urban dispatch across Madgaon (Goa) and Gadhinglaj / Kolhapur (Maharashtra) with GPS proof & OTP.",
    badge: "Hyperlocal Fleet",
  },
];

const SERVICE_ICONS = [Truck, Cpu, Tractor, TrendingUp, Store, Sparkles];

export default function HomePage() {
  return (
    <div>
      {/* Paidavaar-Inspired Hero Section: Har Khet Ki Zaroorat */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-[#F2FAF3] via-white to-[#FFFBEB]/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#15803D] shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                <span>
                  Har Khet Ki Zaroorat • Serving Madgaon (Goa) &amp; Kolhapur /
                  Gadhinglaj (MH)
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
                Genuine Agri-Inputs, Vet Care &amp;{" "}
                <span className="text-[#15803D]">Smart Farm Services</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                <strong className="font-semibold text-slate-900">
                  {BUSINESS_INFO.brandName}
                </strong>{" "}
                is your complete agricultural marketplace for{" "}
                <strong className="font-semibold text-slate-900">
                  Our Products
                </strong>{" "}
                (certified seeds, fertilizers, crop medicines, organic neem oil,
                cattle feed &amp; sprayers) and{" "}
                <strong className="font-semibold text-slate-900">
                  Our Services
                </strong>{" "}
                (same-day 2–6 hr farm delivery, free AI leaf diagnostics,
                tractor/drone booking &amp; live mandi rates).
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#our-products"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#15803D] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-green-900/10 transition-all hover:bg-[#166534] active:scale-[0.98]"
                >
                  <Package className="h-4 w-4" />
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#our-services"
                  className="inline-flex items-center gap-2 rounded-2xl border border-green-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#15803D] shadow-xs transition-all hover:bg-green-50/70"
                >
                  <Cpu className="h-4 w-4 text-[#D97706]" />
                  <span>Explore Our Services</span>
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:bg-slate-50"
                >
                  <IndianRupee className="h-4 w-4 text-[#15803D]" />
                  <span>Full Rate Card</span>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                  Operated by {BUSINESS_INFO.legalEntity}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#D97706]" />
                  2–6 Hr Same-Day MK Delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#15803D]" />
                  UPI, Net Banking, Cards &amp; QR on Delivery
                </span>
              </div>
            </div>

            {/* Right-hand Summary & Sample Transparent Billing Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                      Razorpay Verified Merchant
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-slate-900">
                      Products &amp; Services SLA
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 text-[#D97706]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="text-xs font-medium text-slate-600">
                      Same-Day Hyperlocal Delivery
                    </span>
                    <span className="text-sm font-bold text-[#15803D]">
                      2 – 6 Hours
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="text-xs font-medium text-slate-600">
                      MK Delivery Charge
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      ₹30 Delivery / ₹0 Pickup
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="text-xs font-medium text-slate-600">
                      Farmer AI Tools (Scan &amp; Mandi)
                    </span>
                    <span className="text-sm font-bold text-[#15803D]">
                      ₹0 (Free Forever)
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="text-xs font-medium text-slate-600">
                      Accepted Payments
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      Net Banking / UPI / Cards
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-green-50/80 px-4 py-3">
                    <span className="text-xs font-medium text-slate-700">
                      Legal Proprietor Entity
                    </span>
                    <span className="text-xs font-bold text-[#15803D]">
                      {BUSINESS_INFO.legalEntity}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-center text-[11px] text-slate-500">
                  100% Pre-Dispatch Refund Guarantee •{" "}
                  <Link
                    href="/refund-policy"
                    className="font-semibold text-[#15803D] hover:underline"
                  >
                    Refund Policy
                  </Link>{" "}
                  •{" "}
                  <Link
                    href="/shipping-policy"
                    className="font-semibold text-[#15803D] hover:underline"
                  >
                    Shipping Policy
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 (MAIN FOCUS): OUR PRODUCTS */}
      <section
        id="our-products"
        className="border-b border-slate-100 bg-slate-50/70 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                Our Products • Transparent INR (₹) Pricing
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Certified Agri-Inputs, Cattle Feed &amp; Farm Produce
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Browse genuine crop nutrition, certified seeds, crop medicines,
                veterinary dairy supplements, sprayers, and fresh produce from
                licensed Krushi Seva Kendras. Click{" "}
                <strong className="text-slate-900">Order Now</strong> to pay
                securely via Razorpay Live (Net Banking, UPI, Cards) or QR on
                Delivery (+ ₹30 MK Delivery).
              </p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 text-xs font-semibold text-[#15803D] hover:underline"
            >
              View Complete INR Price Table →
            </Link>
          </div>

          <div className="mt-7">
            <ProductCatalog />
          </div>
        </div>
      </section>

      {/* SECTION 2 (MAIN FOCUS): OUR SERVICES */}
      <section
        id="our-services"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
              Our Services • Digital &amp; Field Operations
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Smart Agricultural Services Built for Every Acre
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Beyond inputs, Me-Kisan OS delivers free AI crop diagnostics,
              verified farm machinery &amp; spray drone bookings, live APMC
              Mandi market intelligence, and 2–6 hour hyperlocal delivery.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl border border-green-200 bg-green-50/70 px-4 py-2.5 text-xs font-bold text-[#15803D] hover:bg-green-100/70"
          >
            <span>Book / Enquire Service</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_CATALOG.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-green-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-[#15803D] ring-1 ring-inset ring-green-200/60">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-[#D97706] ring-1 ring-inset ring-amber-200/70">
                      {service.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {service.category} • {service.slaLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {service.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 px-3.5 py-2.5">
                    <span className="text-[11px] font-semibold text-slate-500">
                      Service Rate
                    </span>
                    <span className="text-xs font-extrabold text-[#15803D]">
                      {service.priceLabel}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How It Works + Razorpay Sample Invoice Transparency */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                Simple 3-Step Fulfilment
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                How Me-Kisan OS Works
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {HOW_IT_WORKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-[#15803D]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-[11px] font-extrabold tracking-widest text-slate-300">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="mt-4 text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sample Tax-Ready Order Invoice (Razorpay Transparency Standard) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-green-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                      <FileText className="h-4 w-4 text-[#15803D]" />
                      <span>Sample Order Invoice</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {BUSINESS_INFO.brandName} • {BUSINESS_INFO.legalEntity}
                    </p>
                  </div>
                  <span className="rounded-lg bg-green-50 px-2.5 py-1 text-[11px] font-bold text-[#15803D]">
                    #MK-INV-2026-1042
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span>Hybrid Maize Seeds (5 kg Pack × 1)</span>
                    <span className="font-semibold">₹850.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Azadirachtin 1500 PPM Neem Oil (1 L × 1)</span>
                    <span className="font-semibold">₹360.00</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-2 text-slate-500">
                    <span>Item Subtotal (Inclusive of Taxes)</span>
                    <span className="font-semibold text-slate-800">₹1,210.00</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>MK Hyperlocal Delivery Fee</span>
                    <span className="font-semibold text-slate-800">₹30.00</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-[#15803D]">
                    <span>Total Payable (INR)</span>
                    <span>₹1,240.00</span>
                  </div>
                </div>
                <p className="mt-3 text-[11px] text-slate-500">
                  Processed securely via Razorpay Live (UPI / Cards / Net Banking)
                  or UPI QR on Delivery. Zero surprise charges at checkout.
                </p>
              </div>
            </div>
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
