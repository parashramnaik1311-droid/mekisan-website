"use client";

import { useState, useEffect } from "react";
import {
  Sprout,
  Leaf,
  Milk,
  Wrench,
  FlaskConical,
  ShoppingBasket,
  ShieldAlert,
  Droplets,
  Store,
  Clock,
  ArrowRight,
} from "lucide-react";
import {
  PRODUCT_FILTER_TABS,
  STATIC_PRODUCTS,
  type Product,
} from "@/lib/data";
import { supabase } from "@/lib/supabase";
import CheckoutModal from "@/components/CheckoutModal";

function ProductVisual({ iconKey }: { iconKey: Product["iconKey"] }) {
  const styles: Record<
    Product["iconKey"],
    { bg: string; fg: string; Icon: typeof Sprout }
  > = {
    seeds: { bg: "bg-emerald-50", fg: "text-[#15803D]", Icon: Sprout },
    fertilizer: { bg: "bg-lime-50", fg: "text-lime-700", Icon: Leaf },
    protection: { bg: "bg-rose-50", fg: "text-rose-700", Icon: ShieldAlert },
    organic: { bg: "bg-teal-50", fg: "text-teal-700", Icon: Droplets },
    cattle: { bg: "bg-amber-50", fg: "text-[#D97706]", Icon: Milk },
    sprayer: { bg: "bg-sky-50", fg: "text-sky-700", Icon: Wrench },
    soil: { bg: "bg-orange-50", fg: "text-orange-700", Icon: FlaskConical },
    produce: {
      bg: "bg-green-50",
      fg: "text-[#15803D]",
      Icon: ShoppingBasket,
    },
  };

  const { bg, fg, Icon } = styles[iconKey] ?? styles.seeds;

  return (
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${bg} ${fg} ring-1 ring-inset ring-black/5`}
    >
      <Icon className="h-7 w-7" />
    </div>
  );
}

function inferFilterKey(product: Product): NonNullable<Product["filterKey"]> {
  if (product.filterKey) return product.filterKey;
  if (product.iconKey === "seeds") return "seeds";
  if (product.iconKey === "fertilizer" || product.iconKey === "soil")
    return "fertilizer";
  if (product.iconKey === "protection" || product.iconKey === "organic")
    return "protection";
  if (product.iconKey === "cattle") return "cattle";
  if (product.iconKey === "sprayer") return "equipment";
  return "produce";
}

export default function ProductCatalog({
  initialCategory = "all",
}: {
  initialCategory?: string;
}) {
  const [products, setProducts] = useState<Product[]>(STATIC_PRODUCTS);
  const [activeFilter, setActiveFilter] = useState<string>(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    setActiveFilter(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      if (!supabase) return;
      try {
        const { data, error } = await supabase
          .from("products")
          .select(
            "id, name, category, unit_size, price_inr, description, seller_name, delivery_eta, badge, icon_key"
          )
          .limit(12);

        if (!active || error || !data || data.length === 0) return;

        const mapped: Product[] = data.map((row) => ({
          id: String(row.id),
          name: String(row.name),
          category: String(row.category ?? "Agri Inputs"),
          unitSize: String(row.unit_size ?? "Standard Pack"),
          priceInr: Number(row.price_inr ?? 0),
          description: String(row.description ?? ""),
          sellerName: String(row.seller_name ?? "Verified Krushi Seva Kendra"),
          deliveryEta: String(
            row.delivery_eta ?? "Same-day (2–6 hrs) via MK Delivery"
          ),
          badge: row.badge ? String(row.badge) : undefined,
          iconKey: (row.icon_key as Product["iconKey"]) ?? "seeds",
        }));

        setProducts(mapped);
      } catch {
        // Fallback silently to STATIC_PRODUCTS
      }
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const visibleProducts =
    activeFilter === "all"
      ? products
      : products.filter((p) => inferFilterKey(p) === activeFilter);

  return (
    <>
      {/* Paidavaar-style Category Filter Bar */}
      <div className="mb-7 flex flex-wrap gap-2">
        {PRODUCT_FILTER_TABS.map((tab) => {
          const isSelected = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                isSelected
                  ? "bg-[#15803D] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50/50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          No items matched this filter right now.{" "}
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className="font-bold text-[#15803D] underline"
          >
            Show all products
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-green-200 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <ProductVisual iconKey={product.iconKey} />
                  {product.badge && (
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-[#D97706] ring-1 ring-inset ring-amber-200/70">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                    {product.category} • {product.unitSize}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="space-y-1.5 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Store className="h-3.5 w-3.5 text-slate-400" />
                    <span>{product.sellerName}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#15803D]" />
                    <span className="font-medium text-slate-700">
                      {product.deliveryEta}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[11px] font-medium text-slate-400">
                      MRP (Incl. taxes)
                    </span>
                    <span className="text-2xl font-bold tracking-tight text-slate-900">
                      ₹{product.priceInr.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#166534] active:scale-[0.98]"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <CheckoutModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
