export interface Product {
  id: string;
  name: string;
  category: string;
  filterKey?:
    | "seeds"
    | "fertilizer"
    | "protection"
    | "cattle"
    | "equipment"
    | "produce";
  unitSize: string;
  priceInr: number;
  description: string;
  sellerName: string;
  deliveryEta: string;
  badge?: string;
  iconKey:
    | "seeds"
    | "fertilizer"
    | "protection"
    | "organic"
    | "cattle"
    | "sprayer"
    | "soil"
    | "produce";
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  priceLabel: string;
  slaLabel: string;
  description: string;
  highlights: string[];
  badge: string;
}

export const BUSINESS_INFO = {
  brandName: "Me-Kisan OS",
  legalEntity: "Prasharam Shivappa Naik",
  supportEmail: "ajitnaik595@gmail.com",
  supportHours: "Mon–Sat, 9:00 AM – 7:00 PM IST",
  locationsSummary:
    "Madgaon (Margao), Goa & Gadhinglaj, Dist. Kolhapur, Maharashtra, India",
  addresses: [
    {
      region: "Goa Operations Hub",
      line1: "Me-Kisan OS (Proprietor: Prasharam Shivappa Naik)",
      line2: "Madgaon (Margao), South Goa, Goa – 403601, India",
    },
    {
      region: "Maharashtra Operations Hub",
      line1: "Me-Kisan OS (Proprietor: Prasharam Shivappa Naik)",
      line2: "Gadhinglaj, Dist. Kolhapur, Maharashtra – 416502, India",
    },
  ],
  copyright:
    "© 2026 Me-Kisan OS. Operated by Prasharam Shivappa Naik. All rights reserved.",
};

export const PRODUCT_FILTER_TABS = [
  { id: "all", label: "All Products" },
  { id: "seeds", label: "Seeds" },
  { id: "fertilizer", label: "Fertilizers & Soil" },
  { id: "protection", label: "Crop Care & Organic" },
  { id: "cattle", label: "Vet & Cattle Feed" },
  { id: "equipment", label: "Sprayers & Tools" },
  { id: "produce", label: "Farm Produce" },
] as const;

export const STATIC_PRODUCTS: Product[] = [
  {
    id: "hybrid-maize-seeds-5kg",
    name: "Hybrid Maize Seeds",
    category: "Seeds & Planting",
    filterKey: "seeds",
    unitSize: "5 kg Pack",
    priceInr: 850,
    description:
      "High-germination, disease-tolerant hybrid maize seeds suited for Kharif and Rabi cultivation across Konkan and Western Maharashtra soils.",
    sellerName: "Gadhinglaj Krushi Seva Kendra",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "Bestseller",
    iconKey: "seeds",
  },
  {
    id: "certified-soybean-seeds-30kg",
    name: "Certified Soybean Seeds (JS-335 / KDS-726)",
    category: "Seeds & Planting",
    filterKey: "seeds",
    unitSize: "30 kg Bag",
    priceInr: 2450,
    description:
      "Lab-tested certified soybean seeds with high germination vigor and uniform pod setting for Kharif sowing.",
    sellerName: "Mahalaxmi Krushi Kendra, Gadhinglaj",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "Govt Certified",
    iconKey: "seeds",
  },
  {
    id: "organic-bio-fertilizer-50kg",
    name: "Organic Bio-Fertilizer",
    category: "Crop Nutrition",
    filterKey: "fertilizer",
    unitSize: "50 kg Bag",
    priceInr: 650,
    description:
      "Enriched microbial bio-fertilizer formulated to boost root development, soil organic carbon, and sustainable crop yields.",
    sellerName: "Sahyadri Agri Inputs, Kolhapur",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "Eco Certified",
    iconKey: "fertilizer",
  },
  {
    id: "water-soluble-npk-19-19-19-1kg",
    name: "NPK 19:19:19 Water-Soluble Fertilizer",
    category: "Crop Nutrition",
    filterKey: "fertilizer",
    unitSize: "1 kg Pouch",
    priceInr: 185,
    description:
      "100% water-soluble balanced Nitrogen, Phosphorus, and Potassium nutrition ideal for drip fertigation and foliar spray.",
    sellerName: "Sahyadri Agri Inputs, Kolhapur",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "Drip Grade",
    iconKey: "fertilizer",
  },
  {
    id: "micronutrient-soil-mix-10kg",
    name: "Micronutrient Soil Mix",
    category: "Soil Health",
    filterKey: "fertilizer",
    unitSize: "10 kg Bucket",
    priceInr: 520,
    description:
      "Chelated zinc, boron, iron, and magnesium soil conditioner designed to prevent deficiency yellowing and improve fruit setting.",
    sellerName: "Mahalaxmi Krushi Kendra, Gadhinglaj",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    iconKey: "soil",
  },
  {
    id: "cold-pressed-neem-oil-1l",
    name: "Azadirachtin 1500 PPM Neem Oil",
    category: "Organic Crop Care",
    filterKey: "protection",
    unitSize: "1 Litre Bottle",
    priceInr: 360,
    description:
      "Cold-pressed organic neem pesticide formulation to control whiteflies, aphids, thrips, and sucking pests naturally.",
    sellerName: "Konkan Krushi Kendra, Madgaon",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "Organic Safe",
    iconKey: "organic",
  },
  {
    id: "broad-spectrum-crop-protection-500ml",
    name: "Broad-Spectrum Fungicide & Pest Shield",
    category: "Crop Protection",
    filterKey: "protection",
    unitSize: "500 ml Bottle",
    priceInr: 440,
    description:
      "CIB&RC compliant crop protection formulation for rapid leaf blight, powdery mildew, and caterpillar defense.",
    sellerName: "Gadhinglaj Krushi Seva Kendra",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "Fast Action",
    iconKey: "protection",
  },
  {
    id: "dairy-cattle-feed-pellet-50kg",
    name: "Dairy Cattle Feed Pellet",
    category: "Vet & Livestock Care",
    filterKey: "cattle",
    unitSize: "50 kg Bag",
    priceInr: 1350,
    description:
      "Balanced high-protein bypass pellet feed fortified with essential minerals and vitamins for higher milk yield and cattle health.",
    sellerName: "Margao Agro & Dairy Mart",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "High Protein",
    iconKey: "cattle",
  },
  {
    id: "vet-calcium-milk-booster-5l",
    name: "Chelated Calcium & Milk Yield Supplement",
    category: "Vet & Livestock Care",
    filterKey: "cattle",
    unitSize: "5 Litre Can",
    priceInr: 680,
    description:
      "Veterinary liquid calcium, phosphorus, and Vitamin D3/B12 tonic for lactating cows & buffaloes to boost fat & SNF.",
    sellerName: "Margao Agro & Dairy Mart",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "Dairy Care",
    iconKey: "cattle",
  },
  {
    id: "knapsack-sprayer-16l",
    name: "Knapsack Agricultural Sprayer",
    category: "Farm Equipment",
    filterKey: "equipment",
    unitSize: "16 L Tank",
    priceInr: 1890,
    description:
      "Heavy-duty 16-litre pressure-regulated knapsack sprayer with brass nozzle set for uniform foliar and crop protection spraying.",
    sellerName: "Konkan Krishi Tools, Madgaon",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "1 Year Warranty",
    iconKey: "sprayer",
  },
  {
    id: "fresh-farm-vegetable-basket",
    name: "Fresh Farm Vegetable Basket",
    category: "Direct Farm Produce",
    filterKey: "produce",
    unitSize: "5 kg Assorted Crate",
    priceInr: 340,
    description:
      "Morning-harvested seasonal vegetables sourced directly from verified local FPOs and smallholder farmers near Margao and Kolhapur.",
    sellerName: "Me-Kisan Partner Farm Collective",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "Farm Fresh",
    iconKey: "produce",
  },
];

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: "mk-hyperlocal-delivery",
    title: "MK Hyperlocal Agri-Input Delivery",
    category: "Farm-Gate Logistics",
    priceLabel: "₹30 Flat (₹0 Store Pickup)",
    slaLabel: "2 – 6 Hours Same-Day",
    description:
      "Dedicated MK Delivery riders dispatch seeds, fertilizers, cattle feed, and sprayers straight from verified Krushi Kendras to your farm or doorstep with pickup/drop photo proof and 4-digit OTP verification.",
    highlights: [
      "Same-day 2–6 hr dispatch across Goa & Kolhapur hubs",
      "Mandatory photo proof & 4-digit delivery OTP",
      "Free self-pickup option directly from seller store",
    ],
    badge: "Flagship Logistics",
  },
  {
    id: "ai-crop-pathology",
    title: "AI Leaf Disease Scan & Agronomist Advisory",
    category: "Crop Advisory",
    priceLabel: "₹0 (Free for Farmers)",
    slaLabel: "Instant Results 24×7",
    description:
      "Farmers snap a leaf or fruit photo inside the Me-Kisan Buyer app to diagnose fungal, pest, or nutrient deficiencies instantly—paired with safe organic and label-recommended dosage plans.",
    highlights: [
      "Supports Marathi, Hindi & English voice/text output",
      "Maps directly to verified nearby input dealers",
      "Reduces wrong-chemical spray losses",
    ],
    badge: "Smart Crop AI",
  },
  {
    id: "machinery-drone-booking",
    title: "Tractor, Spray Drone & Farm Labor Booking",
    category: "Mechanization Services",
    priceLabel: "₹450 – ₹2,500 / acre or day",
    slaLabel: "Verified Local Owners",
    description:
      "Reserve GPS-matched tractors, rotavators, agricultural spray drones, combine harvesters, and skilled farm labor crews directly from verified rural service providers.",
    highlights: [
      "Transparent per-acre / per-hour operator quotes",
      "Direct phone & in-app booking confirmation",
      "Zero hidden middleman commissions",
    ],
    badge: "On-Demand Farm Ops",
  },
  {
    id: "mandi-weather-intel",
    title: "Live Agmarknet Mandi Rates & Spray Weather",
    category: "Market Intelligence",
    priceLabel: "₹0 (Free for Farmers)",
    slaLabel: "Live APMC Sync",
    description:
      "Daily Agmarknet commodity modal/min/max prices across regional APMCs paired with 7-day hyperlocal spray suitability and irrigation weather advisories.",
    highlights: [
      "Prevents distress selling at below-market rates",
      "Wind & rain suitability checks before spraying",
      "AI produce grading certificates for better prices",
    ],
    badge: "Mandi & Weather",
  },
  {
    id: "seller-hub-onboarding",
    title: "Krushi Seva Kendra & Nursery Digital Hub",
    category: "B2B Merchant Enablement",
    priceLabel: "0% Listing Fee",
    slaLabel: "Instant Order Alerts",
    description:
      "Licensed agro-shops, nurseries, and cattle feed stores onboard their catalog online, accept UPI / Cards / Net Banking via Razorpay, issue itemized invoices, and receive automated settlements.",
    highlights: [
      "KYC-verified merchant & GST license checks",
      "Real-time stock, batch & expiry control",
      "Automated digital order receipts & payouts",
    ],
    badge: "Seller Platform",
  },
  {
    id: "fpo-produce-procurement",
    title: "Direct Farm-to-Buyer & FPO Procurement",
    category: "Supply Chain Connect",
    priceLabel: "Custom B2B / Direct Rates",
    slaLabel: "Morning Harvest Pickup",
    description:
      "Connects smallholder growers and FPOs in South Goa and Western Maharashtra directly with bulk institutional buyers and households with fair grade-linked settlement.",
    highlights: [
      "Visual produce quality grading support",
      "Traceable lot sourcing from local growers",
      "Guaranteed 5–7 day dispute & settlement transparency",
    ],
    badge: "FPO Connect",
  },
];

export const POLICY_LINKS = [
  { href: "/pricing", label: "Products & INR Pricing" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/shipping-policy", label: "Shipping & Delivery Policy" },
  { href: "/refund-policy", label: "Refund & Cancellation Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];
