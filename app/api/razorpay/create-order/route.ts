import { NextResponse } from "next/server";
import { BUSINESS_INFO, STATIC_PRODUCTS } from "@/lib/data";

const DELIVERY_FEE_INR = 30;

interface CreateOrderBody {
  productId?: string;
  quantity?: number;
  buyerName?: string;
  buyerPhone?: string;
  buyerEmail?: string;
  deliveryHub?: string;
  deliveryAddress?: string;
  paymentMethod?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateOrderBody;
    const product = STATIC_PRODUCTS.find((p) => p.id === body.productId);

    if (!product) {
      return NextResponse.json(
        { error: "Selected product was not found." },
        { status: 400 }
      );
    }

    const quantity = Number.isInteger(body.quantity)
      ? Math.min(Math.max(Number(body.quantity), 1), 50)
      : 1;

    const keyId =
      process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          error:
            "Razorpay live credentials are not configured on the server. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
        },
        { status: 503 }
      );
    }

    const itemSubtotalInr = product.priceInr * quantity;
    const totalInr = itemSubtotalInr + DELIVERY_FEE_INR;
    const amountPaise = Math.round(totalInr * 100);
    const receipt = `mk_${Date.now().toString(36)}_${product.id.slice(0, 12)}`;

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

    const razorpayResponse = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${authHeader}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: "INR",
        receipt,
        notes: {
          merchant: BUSINESS_INFO.brandName,
          proprietor: BUSINESS_INFO.legalEntity,
          product_id: product.id,
          product_name: product.name,
          quantity: String(quantity),
          delivery_hub: body.deliveryHub || "Madgaon (Margao), Goa",
          delivery_address: body.deliveryAddress || "",
          buyer_name: body.buyerName || "",
          buyer_phone: body.buyerPhone || "",
          buyer_email: body.buyerEmail || "",
          preferred_method: body.paymentMethod || "netbanking",
        },
      }),
    });

    const data = (await razorpayResponse.json()) as {
      id?: string;
      amount?: number;
      currency?: string;
      receipt?: string;
      error?: { description?: string };
    };

    if (!razorpayResponse.ok || !data.id) {
      return NextResponse.json(
        {
          error:
            data.error?.description ||
            "Unable to create Razorpay payment order. Please try again.",
        },
        { status: razorpayResponse.status || 502 }
      );
    }

    return NextResponse.json({
      orderId: data.id,
      amount: data.amount ?? amountPaise,
      currency: data.currency ?? "INR",
      receipt: data.receipt ?? receipt,
      keyId,
      breakdown: {
        itemSubtotalInr,
        deliveryFeeInr: DELIVERY_FEE_INR,
        totalInr,
      },
    });
  } catch (err) {
    console.error("Razorpay create-order error:", err);
    return NextResponse.json(
      { error: "Unexpected error while initializing Razorpay checkout." },
      { status: 500 }
    );
  }
}
