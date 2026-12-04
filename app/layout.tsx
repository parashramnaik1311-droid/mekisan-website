import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS_INFO.brandName} — Hyperlocal Agri-Inputs & Farm Produce Delivery`,
    template: `%s | ${BUSINESS_INFO.brandName}`,
  },
  description:
    "Me-Kisan OS (operated by Prasharam Shivappa Naik) connects farmers and buyers in Madgaon (Goa) and Kolhapur / Gadhinglaj (Maharashtra) with verified Krushi Seva Kendras and farm sellers for same-day 2–6 hour delivery via MK Delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
