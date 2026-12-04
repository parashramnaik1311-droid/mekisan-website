"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { BUSINESS_INFO, POLICY_LINKS } from "@/lib/data";

const PRIMARY_NAV = [
  { href: "/", label: "Home" },
  { href: "/#products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

const POLICY_DROPDOWN_LINKS = POLICY_LINKS.filter(
  (item) => item.href !== "/about" && item.href !== "/contact"
);

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
        >
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-[#f3f4f6] shadow-xs">
            <Image
              src="/logo.jpg"
              alt={`${BUSINESS_INFO.brandName} logo`}
              width={40}
              height={40}
              className="h-full w-full object-cover"
              priority
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-slate-900">
              {BUSINESS_INFO.brandName}
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              By {BUSINESS_INFO.legalEntity}
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-green-50 text-[#15803D]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <span>Compliance & Policies</span>
              <ChevronDown className="h-4 w-4 text-slate-400 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <div className="w-60 rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-900/10">
                {POLICY_DROPDOWN_LINKS.map((policy) => {
                  const isActive = pathname === policy.href;
                  return (
                    <Link
                      key={policy.href}
                      href={policy.href}
                      className={`block rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-green-50 text-[#15803D]"
                          : "text-slate-700 hover:bg-slate-50 hover:text-[#15803D]"
                      }`}
                    >
                      {policy.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <Link
            href="/#products"
            className="ml-2 rounded-xl bg-[#15803D] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#166534] active:scale-[0.98]"
          >
            Order Now
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col space-y-1">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  pathname === item.href
                    ? "bg-green-50 text-[#15803D]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="my-2 border-t border-slate-100 pt-2">
              <p className="px-3.5 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Policies & Legal
              </p>
              {POLICY_DROPDOWN_LINKS.map((policy) => (
                <Link
                  key={policy.href}
                  href={policy.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    pathname === policy.href
                      ? "bg-green-50 text-[#15803D]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {policy.label}
                </Link>
              ))}
            </div>
            <Link
              href="/#products"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl bg-[#15803D] px-4 py-3 text-center text-sm font-semibold text-white shadow-sm"
            >
              Explore Products
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
