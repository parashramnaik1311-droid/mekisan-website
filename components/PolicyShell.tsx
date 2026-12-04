import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data";

interface PolicyShellProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

export default function PolicyShell({
  badge,
  title,
  subtitle,
  lastUpdated = "December 2026",
  children,
}: PolicyShellProps) {
  return (
    <div className="bg-slate-50/50 py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-[#15803D]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-slate-100 pb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-[#15803D]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{badge}</span>
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              {subtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
              <span>
                Legal Entity:{" "}
                <strong className="text-slate-800">
                  {BUSINESS_INFO.legalEntity}
                </strong>
              </span>
              <span>•</span>
              <span>Last Updated: {lastUpdated}</span>
            </div>
          </div>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
            {children}
          </div>

          {/* Merchant Compliance Strip */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs text-slate-600">
            <p className="font-semibold text-slate-900">
              Merchant &amp; Grievance Contact Details
            </p>
            <p className="mt-1">
              {BUSINESS_INFO.brandName} is owned and operated by{" "}
              <span className="font-semibold text-slate-900">
                {BUSINESS_INFO.legalEntity}
              </span>
              .
            </p>
            <div className="mt-3 flex flex-wrap gap-4">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
                {BUSINESS_INFO.locationsSummary}
              </span>
              <a
                href={`mailto:${BUSINESS_INFO.supportEmail}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#15803D] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                {BUSINESS_INFO.supportEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
