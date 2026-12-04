"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { AlertCircle, SearchX } from "lucide-react";

import ProductCard from "@/components/home/ProductCard";
import SearchSkeleton from "./SearchSkeleton";

type Product = {
  id: number;
  title: string;
  slug: string;

  price: number | string;
  offer?: number | string | null;

  images: string[];

  description: string;

  count: number;
  purchaseCount: number;

  isFeatured: boolean;
  isActive: boolean;

  categoryId: number;
};

type ProductResponse = {
  products: Product[];
  nextCursor: number | null;
  hasNextPage: boolean;
};

type SearchResultsProps = {
  query: string;
  sort: string;
  categoryId: string;
  minPrice: string;
  maxPrice: string;
};

const LIMIT = 12;

export default function SearchResults({
  query,
  sort,
  categoryId,
  minPrice,
  maxPrice,
}: SearchResultsProps) {
  const [products, setProducts] = useState<Product[]>([]);

  const [cursor, setCursor] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [hasNextPage, setHasNextPage] = useState(false);

  const [error, setError] = useState(false);

  const observerRef = useRef<HTMLDivElement | null>(null);

  const fetchProducts = useCallback(
    async (nextCursor?: number | null) => {
      try {
        if (nextCursor === undefined || nextCursor === null) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }

        setError(false);

        const params = new URLSearchParams();

        if (query) {
          params.set("q", query);
        }

        if (sort) {
          params.set("sort", sort);
        }

        if (categoryId) {
          params.set("categoryId", categoryId);
        }

        if (minPrice) {
          params.set("minPrice", minPrice);
        }

        if (maxPrice) {
          params.set("maxPrice", maxPrice);
        }

        params.set("limit", String(LIMIT));

        if (nextCursor !== undefined && nextCursor !== null) {
          params.set("cursor", String(nextCursor));
        }

        const response = await fetch(
          `/api/products?${params.toString()}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data: ProductResponse = await response.json();

        setProducts((current) =>
          nextCursor !== undefined && nextCursor !== null
            ? [...current, ...data.products]
            : data.products
        );

        setCursor(data.nextCursor);
        setHasNextPage(data.hasNextPage);
      } catch (error) {
        console.error("Search products error:", error);

        setError(true);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [query, sort, categoryId, minPrice, maxPrice]
  );

  /*
   * وقتی هر کدام از فیلترها تغییر کنند،
   * نتایج باید از ابتدا دریافت شوند.
   */
  useEffect(() => {
    setProducts([]);
    setCursor(null);
    setHasNextPage(false);

    fetchProducts();
  }, [fetchProducts]);

  /*
   * Infinite scroll
   */
  useEffect(() => {
    const element = observerRef.current;

    if (!element || !hasNextPage || loadingMore || cursor === null) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];

        if (firstEntry.isIntersecting) {
          fetchProducts(cursor);
        }
      },
      {
        rootMargin: "500px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [cursor, hasNextPage, loadingMore, fetchProducts]);

  /*
   * Loading
   */
  if (loading) {
    return <SearchSkeleton />;
  }

  /*
   * Error
   */
  if (error) {
    return (
      <div
        className="
          rounded-2xl
          border
          border-[#EF4444]/25
          bg-[#EF4444]/10
          px-6
          py-16
          text-center
        "
      >
        <div
          className="
            mx-auto
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            border
            border-[#EF4444]/30
            bg-[#EF4444]/15
            text-[#EF4444]
          "
        >
          <AlertCircle size={20} />
        </div>

        <p className="mt-5 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
          دریافت نتایج با مشکل مواجه شد
        </p>

        <p className="mt-2 text-[11px] leading-6 text-slate-400">
          لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید.
        </p>

        <button
          type="button"
          onClick={() => fetchProducts()}
          className="
            mt-5
            rounded-xl
            bg-gradient-to-r
            from-[#7C3AED]
            to-[#8B5CF6]
            px-5
            py-2.5
            text-[11px]
            font-bold
            text-[#F8FAFC]
            transition-all
            duration-200
            hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
            active:scale-[0.98]
          "
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  /*
   * No results
   */
  if (products.length === 0) {
    return (
      <div
        className="
          rounded-2xl
          border
          border-[#243047]
          bg-[#0F1726]
          px-6
          py-20
          text-center
        "
      >
        <div
          className="
            mx-auto
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            border
            border-[#7C3AED]/30
            bg-[#7C3AED]/10
            text-[#7C3AED]
          "
        >
          <SearchX size={22} />
        </div>

        <h2 className="mt-5 text-base font-extrabold tracking-tight text-[#F8FAFC]">
          بازی موردنظرت پیدا نشد
        </h2>

        <p className="mt-2 text-[11px] leading-6 text-slate-400">
          فیلترها یا عبارت جستجو را تغییر بده تا نتایج بیشتری ببینی.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[11px] font-medium text-slate-400">
          نمایش{" "}
          <span className="font-extrabold tracking-tight text-[#22D3EE]">
            {products.length}
          </span>{" "}
          نتیجه
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Infinite scroll */}
      {hasNextPage && (
        <div ref={observerRef} className="mt-6">
          {loadingMore && <SearchSkeleton />}
        </div>
      )}

      {/* End */}
      {!hasNextPage && (
        <div className="mt-14 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#243047]" />
          <p className="text-[11px] font-medium text-slate-500">
            همه نتایج نمایش داده شدند
          </p>
          <span className="h-px w-8 bg-[#243047]" />
        </div>
      )}
    </>
  );
}