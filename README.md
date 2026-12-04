# Me-Kisan OS Website

Official Next.js (App Router) + Tailwind CSS website for **Me-Kisan OS**, operated by **Prasharam Shivappa Naik**.

## Business & Compliance Overview
- **Brand Name:** Me-Kisan OS
- **Legal Entity / Proprietor:** Prasharam Shivappa Naik
- **Operating Locations:** Madgaon (Margao), Goa & Kolhapur / Gadhinglaj, Maharashtra, India
- **Support Email:** ajitnaik595@gmail.com
- **Apps:** Me-Kisan Buyer, Me-Kisan Seller, MK Delivery

## Routes
- `/` — Home (Hero, 3-Step Workflow, INR Product Catalog Preview, Interactive Order Checkout Modal, App Suite)
- `/about` — About Us & Ecosystem Overview
- `/contact` — Contact Details, Operating Hubs & Support Form (`contact_inquiries`)
- `/privacy-policy` — Indian IT Act & DPDP-compliant Privacy Policy
- `/terms` — Terms & Conditions
- `/refund-policy` — Refund & Cancellation Policy
- `/shipping-policy` — Shipping & Delivery Policy (2–6 hr Hyperlocal & 2–5 Day Regional SLA)

## Local Development

```bash
npm install
npm run dev
```

## Razorpay Live Payments & Supabase Configuration
Copy `.env.example` to `.env.local` and set:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

RAZORPAY_KEY_ID=rzp_live_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_your_key_id
```

Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `NEXT_PUBLIC_RAZORPAY_KEY_ID` in Vercel Project Settings → Environment Variables for live Net Banking, UPI, and Card payments via `/api/razorpay/create-order` and `/api/razorpay/verify-payment`. Never commit `.env.local` or secret keys to GitHub.
