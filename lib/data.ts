export interface Product {
  id: string;
  name: string;
  category: string;
  unitSize: string;
  priceInr: number;
  description: string;
  sellerName: string;
  deliveryEta: string;
  badge?: string;
  iconKey: "seeds" | "fertilizer" | "cattle" | "sprayer" | "soil" | "produce";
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

export const STATIC_PRODUCTS: Product[] = [
  {
    id: "hybrid-maize-seeds-5kg",
    name: "Hybrid Maize Seeds",
    category: "Seeds & Planting",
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
    id: "organic-bio-fertilizer-50kg",
    name: "Organic Bio-Fertilizer",
    category: "Crop Nutrition",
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
    id: "dairy-cattle-feed-pellet-50kg",
    name: "Dairy Cattle Feed Pellet",
    category: "Livestock & Dairy",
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
    id: "knapsack-sprayer-16l",
    name: "Knapsack Agricultural Sprayer",
    category: "Farm Equipment",
    unitSize: "16 L Tank",
    priceInr: 1890,
    description:
      "Heavy-duty 16-litre manual & pressure-regulated knapsack sprayer with brass nozzle set for uniform foliar and crop protection spraying.",
    sellerName: "Konkan Krishi Tools, Madgaon",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    badge: "1 Year Warranty",
    iconKey: "sprayer",
  },
  {
    id: "micronutrient-soil-mix-10kg",
    name: "Micronutrient Soil Mix",
    category: "Soil Health",
    unitSize: "10 kg Bucket",
    priceInr: 520,
    description:
      "Chelated zinc, boron, iron, and magnesium soil conditioner designed to prevent deficiency yellowing and improve fruit setting.",
    sellerName: "Mahalaxmi Krushi Kendra, Gadhinglaj",
    deliveryEta: "Same-day (2–6 hrs) via MK Delivery",
    iconKey: "soil",
  },
  {
    id: "fresh-farm-vegetable-basket",
    name: "Fresh Farm Vegetable Basket",
    category: "Direct Farm Produce",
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

export const POLICY_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/shipping-policy", label: "Shipping & Delivery Policy" },
  { href: "/refund-policy", label: "Refund & Cancellation Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];
