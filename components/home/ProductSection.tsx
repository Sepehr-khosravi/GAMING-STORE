"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductSkeleton";
import { Gamepad2, Sparkles } from "lucide-react";

type Category = {
id: number;
name: string;
slug: string;
};

type Product = {
id: number;
title: string;
slug: string;
price: number | string;
offer?: number | string | null;
images: string[];
count: number;
isFeatured: boolean;
isActive: boolean;
category?: Category | null;
};

type ProductResponse = {
products: Product[];
nextCursor: number | null;
hasNextPage: boolean;
};

const LIMIT = 6;

export default function ProductSection() {
const [products, setProducts] = useState<Product[]>([]);
const [cursor, setCursor] = useState<number | null>(null);

const [initialLoading, setInitialLoading] = useState(true);
const [loadingMore, setLoadingMore] = useState(false);
const [hasNextPage, setHasNextPage] = useState(true);

const observerRef = useRef<HTMLDivElement | null>(null);

const fetchProducts = useCallback(
async (nextCursor?: number | null) => {
try {
const params = new URLSearchParams();

    params.set("limit", String(LIMIT));
    params.set("sort", "popular");

    if (
      nextCursor !== null &&
      nextCursor !== undefined
    ) {
      params.set("cursor", String(nextCursor));
    }

    const response = await fetch(
      `/api/products?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data: ProductResponse =
      await response.json();

    setProducts((current) =>
      nextCursor
        ? [...current, ...data.products]
        : data.products
    );

    setCursor(data.nextCursor);
    setHasNextPage(data.hasNextPage);
  } catch (error) {
    console.error("Product fetch error:", error);
  } finally {
    setInitialLoading(false);
    setLoadingMore(false);
  }
},
[]


);

// Initial fetch
useEffect(() => {
fetchProducts();
}, [fetchProducts]);

// Infinite scroll
useEffect(() => {
const element = observerRef.current;


if (
  !element ||
  !hasNextPage ||
  loadingMore
) {
  return;
}

const observer = new IntersectionObserver(
  (entries) => {
    const firstEntry = entries[0];

    if (
      firstEntry.isIntersecting &&
      cursor !== null
    ) {
      setLoadingMore(true);
      fetchProducts(cursor);
    }
  },
  {
    rootMargin: "500px",
  }
);

observer.observe(element);

return () => observer.disconnect();


}, [
cursor,
hasNextPage,
loadingMore,
fetchProducts,
]);

return ( <section
   id="products"
   dir="rtl"
   className="
     relative
     w-full
     overflow-hidden
     border-y
     border-[#243047]/60
     bg-[#080D18]
   "
 >
{/* Ambient glow */} <div className="pointer-events-none absolute -left-40 top-1/4 h-[320px] w-[320px] rounded-full bg-[#7C3AED]/[0.055] blur-[120px]" />


  <div className="pointer-events-none absolute -right-40 bottom-1/4 h-[300px] w-[300px] rounded-full bg-[#22D3EE]/[0.025] blur-[120px]" />

  <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-6 md:py-14 lg:px-8">
    {/* Header */}
    <div className="mb-8 flex items-end justify-between gap-4">
      <div className="flex items-center gap-3">
        <div
          className="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-xl
            border
            border-[#7C3AED]/25
            bg-[#7C3AED]/10
            shadow-[0_0_25px_rgba(124,58,237,0.08)]
          "
        >
          <Gamepad2
            className="h-5 w-5 text-[#A78BFA]"
            strokeWidth={1.7}
          />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
              همه محصولات
            </h2>

            <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
          </div>

          <p className="mt-1 text-[11px] font-medium text-slate-500 sm:text-xs">
            بازی، اکانت و محصولات دیجیتال فروشگاه
          </p>
        </div>
      </div>
    </div>

    {/* Initial loading */}
    {initialLoading ? (
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-7">
        {Array.from({ length: 6 }).map(
          (_, index) => (
            <ProductSkeleton key={index} />
          )
        )}
      </div>
    ) : products.length === 0 ? (
      <div
        className="
          flex
          min-h-[260px]
          flex-col
          items-center
          justify-center
          rounded-2xl
          border
          border-[#243047]
          bg-[#0F1726]
          px-6
          py-16
          text-center
        "
      >
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            border
            border-[#243047]
            bg-[#162033]
          "
        >
          <Gamepad2
            className="h-6 w-6 text-slate-600"
            strokeWidth={1.6}
          />
        </div>

        <p className="mt-4 text-sm font-bold text-slate-400">
          محصولی برای نمایش وجود ندارد.
        </p>

        <p className="mt-1 text-[11px] font-medium text-slate-600">
          به‌زودی محصولات جدیدی اضافه می‌شوند.
        </p>
      </div>
    ) : (
      <>
        {/* Products */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-7">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {/* Infinite Scroll */}
        {hasNextPage && (
          <div
            ref={observerRef}
            className="
              mt-8
              grid
              grid-cols-2
              gap-3
              sm:gap-5
              lg:grid-cols-3
              lg:gap-7
            "
          >
            {loadingMore &&
              Array.from({ length: 3 }).map(
                (_, index) => (
                  <ProductSkeleton
                    key={index}
                  />
                )
              )}
          </div>
        )}

        {/* End */}
        {!hasNextPage && (
          <div className="mt-14 flex flex-col items-center text-center">
            <div className="mb-3 h-px w-20 bg-gradient-to-r from-transparent via-[#7C3AED]/40 to-transparent" />

            <p className="text-[10px] font-medium text-slate-600">
              همه محصولات موجود نمایش داده شدند.
            </p>
          </div>
        )}
      </>
    )}
  </div>
</section>

);
}
