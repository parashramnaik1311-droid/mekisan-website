"use client";

import { useState, useEffect } from "react";
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Landmark,
  QrCode,
  Truck,
  Minus,
  Plus,
} from "lucide-react";
import { BUSINESS_INFO, type Product } from "@/lib/data";

interface CheckoutModalProps {
  product: Product | null;
  onClose: () => void;
}

type PaymentMethod = "upi" | "cards" | "netbanking" | "qr_delivery";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  subtitle: string;
  icon: typeof Smartphone;
}[] = [
  {
    id: "upi",
    label: "UPI (GPay, PhonePe, BHIM)",
    subtitle: "Instant zero-fee UPI payment via Razorpay",
    icon: Smartphone,
  },
  {
    id: "cards",
    label: "Credit / Debit Cards",
    subtitle: "RuPay, Visa, Mastercard (256-bit SSL)",
    icon: CreditCard,
  },
  {
    id: "netbanking",
    label: "Net Banking",
    subtitle: "SBI, HDFC, ICICI, Axis & 50+ Indian banks",
    icon: Landmark,
  },
  {
    id: "qr_delivery",
    label: "UPI QR on Delivery",
    subtitle: "Scan MK Delivery partner QR upon doorstep arrival",
    icon: QrCode,
  },
];

const DELIVERY_FEE_INR = 30;

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function CheckoutModal({ product, onClose }: CheckoutModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [deliveryHub, setDeliveryHub] = useState("Madgaon (Margao), Goa");
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setPaymentMethod("upi");
    setOrderPlaced(false);
  }, [product]);

  if (!product) return null;

  const itemSubtotal = product.priceInr * quantity;
  const totalPayable = itemSubtotal + DELIVERY_FEE_INR;
  const selectedPayment = PAYMENT_OPTIONS.find((p) => p.id === paymentMethod);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900"
          aria-label="Close checkout modal"
        >
          <X className="h-4 w-4" />
        </button>

        {orderPlaced ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-[#15803D]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3
              id="checkout-modal-title"
              className="mt-4 text-xl font-bold text-slate-900"
            >
              Order Preview Confirmed
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Thank you{buyerName ? `, ${buyerName}` : ""}. Your sample order
              checkout flow for{" "}
              <span className="font-semibold text-slate-900">
                {product.name} ({quantity} × {product.unitSize})
              </span>{" "}
              has been validated.
            </p>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-sm">
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Merchant</span>
                <span className="font-semibold text-slate-900">
                  {BUSINESS_INFO.brandName} ({BUSINESS_INFO.legalEntity})
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Delivery Zone</span>
                <span className="font-medium text-slate-800">{deliveryHub}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Payment Mode</span>
                <span className="font-medium text-slate-800">
                  {selectedPayment?.label}
                </span>
              </div>
              <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                <span>Total Payable</span>
                <span className="text-[#15803D]">{formatInr(totalPayable)}</span>
              </div>
            </div>

            <p className="mt-4 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800">
              In production, selecting UPI, Cards, or Net Banking launches the
              live Razorpay Checkout gateway. Hyperlocal dispatch occurs within
              2–6 hours via MK Delivery.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-2xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="pr-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-[#15803D]">
                <Truck className="h-3.5 w-3.5" />
                MK Delivery • Same-Day (2–6 hrs)
              </span>
              <h3
                id="checkout-modal-title"
                className="mt-2.5 text-xl font-bold text-slate-900"
              >
                Order Checkout Preview
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Fulfilled by {product.sellerName} • Merchant:{" "}
                {BUSINESS_INFO.brandName}
              </p>
            </div>

            {/* Product Summary & Quantity */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {product.name}
                </p>
                <p className="text-xs text-slate-500">
                  {product.unitSize} • {formatInr(product.priceInr)} / unit
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-6 text-center text-sm font-semibold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Delivery Details */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Enter buyer full name"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Mobile Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
                />
              </div>
            </div>

            <div className="mt-3">
              <label
                htmlFor="checkout-hub"
                className="block text-xs font-semibold text-slate-700"
              >
                Hyperlocal Delivery Zone
              </label>
              <select
                id="checkout-hub"
                value={deliveryHub}
                onChange={(e) => setDeliveryHub(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
              >
                <option value="Madgaon (Margao), Goa">
                  Madgaon (Margao), South Goa
                </option>
                <option value="Gadhinglaj, Dist. Kolhapur, Maharashtra">
                  Gadhinglaj, Dist. Kolhapur, Maharashtra
                </option>
                <option value="Kolhapur City & Surrounding Talukas">
                  Kolhapur City &amp; Surrounding Talukas
                </option>
              </select>
            </div>

            {/* Payment Method Selection */}
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Select Payment Option
              </p>
              <div className="mt-2 grid gap-2">
                {PAYMENT_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const active = paymentMethod === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition-all ${
                        active
                          ? "border-[#15803D] bg-green-50/70 ring-1 ring-[#15803D]"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.id}
                        checked={active}
                        onChange={() => setPaymentMethod(option.id)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? "bg-[#15803D] text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-semibold text-slate-900">
                          {option.label}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {option.subtitle}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="mt-4 space-y-1.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>
                  Item Total ({quantity} × {formatInr(product.priceInr)})
                </span>
                <span className="font-medium text-slate-900">
                  {formatInr(itemSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>MK Delivery Fee (Hyperlocal)</span>
                <span className="font-medium text-slate-900">
                  {formatInr(DELIVERY_FEE_INR)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                <span>Total Payable (INR)</span>
                <span className="text-[#15803D]">{formatInr(totalPayable)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#166534] active:scale-[0.99]"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>
                {paymentMethod === "qr_delivery"
                  ? `Place Order (${formatInr(totalPayable)} via UPI QR on Delivery)`
                  : `Pay ${formatInr(totalPayable)} Securely`}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
