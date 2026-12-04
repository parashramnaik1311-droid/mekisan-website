import crypto from "crypto";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

interface VerifyPaymentBody {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  orderDetails?: {
    productId?: string;
    productName?: string;
    quantity?: number;
    totalInr?: number;
    buyerName?: string;
    buyerPhone?: string;
    buyerEmail?: string;
    deliveryHub?: string;
    deliveryAddress?: string;
    paymentMethod?: string;
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as VerifyPaymentBody;
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { verified: false, error: "Missing Razorpay payment signature fields." },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json(
        {
          verified: false,
          error: "Razorpay secret key is not configured on the server.",
        },
        { status: 503 }
      );
    }

    const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(payload)
      .digest("hex");

    const expectedBuffer = Buffer.from(expectedSignature, "utf8");
    const receivedBuffer = Buffer.from(razorpay_signature, "utf8");

    const isValid =
      expectedBuffer.length === receivedBuffer.length &&
      crypto.timingSafeEqual(expectedBuffer, receivedBuffer);

    if (!isValid) {
      return NextResponse.json(
        { verified: false, error: "Invalid Razorpay payment signature." },
        { status: 400 }
      );
    }

    // Best-effort persistence to Supabase if configured and orders table exists
    if (supabase && body.orderDetails) {
      try {
        await supabase.from("orders").insert([
          {
            razorpay_order_id,
            razorpay_payment_id,
            product_id: body.orderDetails.productId,
            product_name: body.orderDetails.productName,
            quantity: body.orderDetails.quantity,
            total_inr: body.orderDetails.totalInr,
            buyer_name: body.orderDetails.buyerName,
            buyer_phone: body.orderDetails.buyerPhone,
            buyer_email: body.orderDetails.buyerEmail,
            delivery_hub: body.orderDetails.deliveryHub,
            delivery_address: body.orderDetails.deliveryAddress,
            payment_method: body.orderDetails.paymentMethod || "razorpay",
            payment_status: "paid",
          },
        ]);
      } catch {
        // Non-blocking if Supabase table is not provisioned yet
      }
    }

    return NextResponse.json({
      verified: true,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
    });
  } catch (err) {
    console.error("Razorpay verify-payment error:", err);
    return NextResponse.json(
      { verified: false, error: "Payment verification failed." },
      { status: 500 }
    );
  }
}
