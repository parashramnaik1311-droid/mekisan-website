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
  Loader2,
  AlertCircle,
} from "lucide-react";
import { BUSINESS_INFO, type Product } from "@/lib/data";

interface CheckoutModalProps {
  product: Product | null;
  onClose: () => void;
}

type PaymentMethod = "netbanking" | "upi" | "cards" | "qr_delivery";

interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (response: RazorpayFailureResponse) => void
  ) => void;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
    method?: "netbanking" | "upi" | "card";
  };
  config?: {
    display?: {
      blocks?: Record<string, { name: string; instruments: { method: string }[] }>;
      sequence?: string[];
      preferences?: { show_default_blocks?: boolean };
    };
  };
  notes?: Record<string, string>;
  theme?: { color?: string };
  handler: (response: RazorpaySuccessResponse) => void;
  modal?: { ondismiss?: () => void };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  subtitle: string;
  badge?: string;
  icon: typeof Smartphone;
}[] = [
  {
    id: "netbanking",
    label: "Net Banking (All Indian Banks)",
    subtitle: "SBI, HDFC, ICICI, Axis, Kotak, Bank of Baroda & 50+ banks",
    badge: "Live",
    icon: Landmark,
  },
  {
    id: "upi",
    label: "UPI (GPay, PhonePe, BHIM)",
    subtitle: "Instant zero-fee UPI payment via Razorpay",
    badge: "Instant",
    icon: Smartphone,
  },
  {
    id: "cards",
    label: "Credit / Debit Cards",
    subtitle: "RuPay, Visa, Mastercard (256-bit SSL)",
    icon: CreditCard,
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

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Razorpay)));
      existing.addEventListener("error", () => resolve(false));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutModal({ product, onClose }: CheckoutModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("netbanking");
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [deliveryHub, setDeliveryHub] = useState("Madgaon (Margao), Goa");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    paymentId?: string;
    mode: "razorpay" | "qr_delivery";
  } | null>(null);

  useEffect(() => {
    setQuantity(1);
    setPaymentMethod("netbanking");
    setErrorMessage(null);
    setProcessing(false);
    setConfirmedOrder(null);
  }, [product]);

  if (!product) return null;

  const itemSubtotal = product.priceInr * quantity;
  const totalPayable = itemSubtotal + DELIVERY_FEE_INR;
  const selectedPayment = PAYMENT_OPTIONS.find((p) => p.id === paymentMethod);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (paymentMethod === "qr_delivery") {
      setConfirmedOrder({
        orderId: `MK_POD_${Date.now().toString(36).toUpperCase()}`,
        mode: "qr_delivery",
      });
      return;
    }

    setProcessing(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        setErrorMessage(
          "Unable to load Razorpay Checkout SDK. Please check your internet connection and try again."
        );
        setProcessing(false);
        return;
      }

      const createResponse = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          quantity,
          buyerName: buyerName.trim(),
          buyerPhone: buyerPhone.trim(),
          buyerEmail: buyerEmail.trim(),
          deliveryHub,
          deliveryAddress: deliveryAddress.trim(),
          paymentMethod,
        }),
      });

      const orderData = (await createResponse.json()) as {
        orderId?: string;
        amount?: number;
        currency?: string;
        keyId?: string;
        error?: string;
      };

      if (!createResponse.ok || !orderData.orderId || !orderData.keyId) {
        setErrorMessage(
          orderData.error || "Could not create Razorpay order. Please retry."
        );
        setProcessing(false);
        return;
      }

      const preferredRazorpayMethod =
        paymentMethod === "netbanking"
          ? "netbanking"
          : paymentMethod === "cards"
          ? "card"
          : "upi";

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount ?? totalPayable * 100,
        currency: orderData.currency ?? "INR",
        name: BUSINESS_INFO.brandName,
        description: `${product.name} (${quantity} × ${product.unitSize})`,
        image: "/logo.jpg",
        order_id: orderData.orderId,
        prefill: {
          name: buyerName.trim(),
          contact: buyerPhone.trim(),
          email: buyerEmail.trim() || BUSINESS_INFO.supportEmail,
          method: preferredRazorpayMethod,
        },
        config: {
          display: {
            blocks: {
              netbanking: {
                name: "Pay via Net Banking",
                instruments: [{ method: "netbanking" }],
              },
              upi: {
                name: "Pay via UPI",
                instruments: [{ method: "upi" }],
              },
              cards: {
                name: "Credit & Debit Cards",
                instruments: [{ method: "card" }],
              },
            },
            sequence:
              paymentMethod === "netbanking"
                ? ["block.netbanking", "block.upi", "block.cards"]
                : paymentMethod === "cards"
                ? ["block.cards", "block.netbanking", "block.upi"]
                : ["block.upi", "block.netbanking", "block.cards"],
            preferences: {
              show_default_blocks: true,
            },
          },
        },
        notes: {
          merchant: BUSINESS_INFO.brandName,
          proprietor: BUSINESS_INFO.legalEntity,
          delivery_hub: deliveryHub,
        },
        theme: {
          color: "#15803D",
        },
        handler: async (response) => {
          try {
            const verifyResponse = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderDetails: {
                  productId: product.id,
                  productName: product.name,
                  quantity,
                  totalInr: totalPayable,
                  buyerName: buyerName.trim(),
                  buyerPhone: buyerPhone.trim(),
                  buyerEmail: buyerEmail.trim(),
                  deliveryHub,
                  deliveryAddress: deliveryAddress.trim(),
                  paymentMethod,
                },
              }),
            });

            const verifyData = (await verifyResponse.json()) as {
              verified?: boolean;
              orderId?: string;
              paymentId?: string;
              error?: string;
            };

            if (!verifyResponse.ok || !verifyData.verified) {
              setErrorMessage(
                verifyData.error ||
                  "Payment signature verification failed. Please contact support with your payment ID."
              );
              setProcessing(false);
              return;
            }

            setConfirmedOrder({
              orderId: verifyData.orderId || response.razorpay_order_id,
              paymentId: verifyData.paymentId || response.razorpay_payment_id,
              mode: "razorpay",
            });
            setProcessing(false);
          } catch {
            setErrorMessage(
              "Unable to verify payment signature. Please contact ajitnaik595@gmail.com."
            );
            setProcessing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setProcessing(false);
          },
        },
      });

      rzp.on("payment.failed", (failure) => {
        setErrorMessage(
          failure.error?.description ||
            "Payment failed or was declined. Please retry using Net Banking, UPI, or Card."
        );
        setProcessing(false);
      });

      rzp.open();
    } catch {
      setErrorMessage("Network error while starting payment. Please try again.");
      setProcessing(false);
    }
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

        {confirmedOrder ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-[#15803D]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3
              id="checkout-modal-title"
              className="mt-4 text-xl font-bold text-slate-900"
            >
              {confirmedOrder.mode === "razorpay"
                ? "Payment Verified & Order Confirmed"
                : "Pay-on-Delivery Order Confirmed"}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Thank you{buyerName ? `, ${buyerName}` : ""}. Your order for{" "}
              <span className="font-semibold text-slate-900">
                {product.name} ({quantity} × {product.unitSize})
              </span>{" "}
              has been confirmed for same-day MK Delivery.
            </p>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-sm">
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Order ID</span>
                <span className="font-mono text-xs font-semibold text-slate-900">
                  {confirmedOrder.orderId}
                </span>
              </div>
              {confirmedOrder.paymentId && (
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Razorpay Payment ID</span>
                  <span className="font-mono text-xs font-semibold text-[#15803D]">
                    {confirmedOrder.paymentId}
                  </span>
                </div>
              )}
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
                <span>
                  {confirmedOrder.mode === "razorpay"
                    ? "Total Paid"
                    : "Payable on Delivery"}
                </span>
                <span className="text-[#15803D]">{formatInr(totalPayable)}</span>
              </div>
            </div>

            <p className="mt-4 rounded-xl bg-green-50 px-3.5 py-2.5 text-xs text-[#15803D]">
              Hyperlocal dispatch via MK Delivery occurs within 2–6 hours
              (orders after 6:00 PM delivered next morning). Support:{" "}
              {BUSINESS_INFO.supportEmail}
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
                Checkout — {BUSINESS_INFO.brandName}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Fulfilled by {product.sellerName} • Operated by{" "}
                {BUSINESS_INFO.legalEntity}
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
                  onClick={() => setQuantity((q) => Math.min(50, q + 1))}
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
                  Full Name *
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
                  Mobile Number *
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

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email (for receipt)
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
                />
              </div>
              <div>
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
            </div>

            <div className="mt-3">
              <label
                htmlFor="checkout-address"
                className="block text-xs font-semibold text-slate-700"
              >
                Farm / Home Delivery Address *
              </label>
              <input
                id="checkout-address"
                type="text"
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="House/Farm no., Village/Taluka, Landmark & PIN"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#15803D] focus:ring-2 focus:ring-green-100"
              />
            </div>

            {/* Payment Method Selection */}
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Select Payment Option (Razorpay Live)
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
                        <span className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                          <span>{option.label}</span>
                          {option.badge && (
                            <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold uppercase text-[#15803D]">
                              {option.badge}
                            </span>
                          )}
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

            {errorMessage && (
              <div className="mt-3 flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={processing}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#166534] active:scale-[0.99] disabled:opacity-60"
            >
              {processing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              <span>
                {processing
                  ? "Connecting to Razorpay..."
                  : paymentMethod === "qr_delivery"
                  ? `Place Order (${formatInr(totalPayable)} via UPI QR on Delivery)`
                  : `Pay ${formatInr(totalPayable)} via Razorpay`}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
