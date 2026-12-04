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

## Optional Supabase Configuration
Copy `.env.example` to `.env.local` and set:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

If environment variables are omitted, the catalog and contact form fall back gracefully to static data and instant confirmation.
