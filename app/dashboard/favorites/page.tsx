"use client";

import Link from "next/link";
import { Heart, ArrowRight, RefreshCw, Loader2, Gamepad2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import ProductCard from "@/components/home/ProductCard";
import ProductSkeleton from "@/components/home/ProductSkeleton";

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

type Favorite = {
  id: number;
  productId: number;
  product: Product;
};

type FavoritesResponse = {
  favorites: Favorite[];
  nextCursor: number | null;
};

const PAGE_SIZE = 20;

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState(false);

  const [nextCursor, setNextCursor] = useState<number | null>(null);

  const [hasMore, setHasMore] = useState(true);

  const loadingMoreRef = useRef(false);

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const fetchFavorites = useCallback(async (cursor?: number) => {
    try {
      if (cursor === undefined) {
        setLoading(true);
        setError(false);
      } else {
        if (loadingMoreRef.current) {
          return;
        }

        loadingMoreRef.current = true;
        setLoadingMore(true);
      }

      const params = new URLSearchParams();

      params.set("limit", String(PAGE_SIZE));

      if (cursor !== undefined) {
        params.set("cursor", String(cursor));
      }

      const response = await fetch(`/api/favorites?${params.toString()}`, {
        method: "GET",
        cache: "no-store",
      });

      if (response.status === 401) {
        window.location.href = "/login?redirect=/dashboard/favorites";

        return;
      }

      if (!response.ok) {
        throw new Error("Failed to fetch favorites");
      }

      const data: FavoritesResponse = await response.json();

      const newFavorites = data.favorites ?? [];

      if (cursor === undefined) {
        setFavorites(newFavorites);
      } else {
        setFavorites((current) => [...current, ...newFavorites]);
      }

      setNextCursor(data.nextCursor ?? null);

      setHasMore(
        data.nextCursor !== null && data.nextCursor !== undefined
      );
    } catch (error) {
      console.error("Failed to fetch favorites:", error);

      if (cursor === undefined) {
        setError(true);
      }
    } finally {
      if (cursor === undefined) {
        setLoading(false);
      } else {
        loadingMoreRef.current = false;
        setLoadingMore(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  useEffect(() => {
    const target = loadMoreRef.current;

    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry.isIntersecting) {
          return;
        }

        if (loading) {
          return;
        }

        if (loadingMoreRef.current) {
          return;
        }

        if (!hasMore) {
          return;
        }

        if (nextCursor === null) {
          return;
        }

        fetchFavorites(nextCursor);
      },
      {
        rootMargin: "400px",
        threshold: 0,
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [fetchFavorites, hasMore, loading, nextCursor]);

  const handleRemoveFavorite = async (productId: number) => {
    const previousFavorites = favorites;

    setFavorites((current) =>
      current.filter((favorite) => favorite.productId !== productId)
    );

    try {
      const response = await fetch(`/api/favorites/${productId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to remove favorite");
      }
    } catch (error) {
      console.error("Remove favorite error:", error);

      setFavorites(previousFavorites);
    }
  };

  const handleRefresh = async () => {
    setNextCursor(null);
    setHasMore(true);

    await fetchFavorites();
  };

  return (
    <main dir="rtl" className="relative min-h-screen bg-[#080D18]">
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -top-32
          right-0
          h-72
          w-72
          rounded-full
          bg-[#7C3AED]/[0.05]
          blur-[110px]
        "
      />

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          top-40
          left-0
          h-72
          w-72
          rounded-full
          bg-[#22D3EE]/[0.03]
          blur-[120px]
        "
      />

      <section
        className="
          relative
          mx-auto
          max-w-7xl
          px-5
          pb-20
          pt-10
          sm:px-6
          sm:pt-14
          lg:px-8
        "
      >
        {/* Header */}
        <div
          className="
            mb-10
            flex
            flex-col
            gap-5
            sm:flex-row
            sm:items-end
            sm:justify-between
          "
        >
          <div>
            <Link
              href="/dashboard"
              className="
                group
                mb-5
                inline-flex
                items-center
                gap-2
                text-[11px]
                font-bold
                text-slate-500
                transition-colors
                duration-200
                hover:text-[#F8FAFC]
              "
            >
              <ArrowRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
              داشبورد
            </Link>

            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#EF4444]/30
                  bg-[#EF4444]/10
                  text-[#EF4444]
                "
              >
                <Heart size={18} className="fill-current" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="
                      h-3
                      w-[3px]
                      rounded-full
                      bg-gradient-to-b
                      from-[#7C3AED]
                      to-[#22D3EE]
                    "
                  />

                  <span
                    className="
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.25em]
                      text-[#22D3EE]
                    "
                  >
                    Favorites
                  </span>
                </div>

                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-3xl">
                  علاقه‌مندی‌های من
                </h1>
              </div>
            </div>

            {!loading && !error && (
              <p className="mt-4 text-[11px] text-slate-400 sm:text-xs">
                {favorites.length} محصول در لیست علاقه‌مندی‌ها
              </p>
            )}
          </div>

          {!loading && !error && (
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loadingMore}
              className="
                flex
                h-10
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-[#243047]
                bg-[#162033]
                px-4
                text-[11px]
                font-bold
                text-slate-300
                transition-all
                duration-200
                hover:border-[#7C3AED]/50
                hover:text-[#F8FAFC]
                disabled:cursor-not-allowed
                disabled:opacity-50
                active:scale-[0.97]
              "
            >
              <RefreshCw
                size={13}
                className={loadingMore ? "animate-spin" : ""}
              />

              بروزرسانی
            </button>
          )}
        </div>

        {/* Initial Loading */}
        {loading && (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div
            className="
              rounded-2xl
              border
              border-[#EF4444]/25
              bg-[#EF4444]/10
              px-6
              py-20
              text-center
            "
          >
            <div
              className="
                mx-auto
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                border
                border-[#EF4444]/30
                bg-[#EF4444]/15
                text-[#EF4444]
              "
            >
              <Heart size={24} />
            </div>

            <h2 className="mt-5 text-base font-extrabold tracking-tight text-[#F8FAFC]">
              دریافت علاقه‌مندی‌ها ناموفق بود
            </h2>

            <p className="mt-2 text-[11px] text-slate-400">
              مشکلی در دریافت اطلاعات پیش آمده.
            </p>

            <button
              type="button"
              onClick={() => {
                setNextCursor(null);
                setHasMore(true);
                fetchFavorites();
              }}
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-[#7C3AED]
                to-[#8B5CF6]
                px-5
                py-3
                text-[11px]
                font-bold
                text-[#F8FAFC]
                transition-all
                duration-200
                hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
                active:scale-[0.98]
              "
            >
              تلاش دوباره
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && favorites.length === 0 && (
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
                h-20
                w-20
                items-center
                justify-center
                rounded-2xl
                border
                border-[#7C3AED]/30
                bg-[#7C3AED]/10
                text-[#7C3AED]
              "
            >
              <Gamepad2 size={30} />
            </div>

            <h2 className="mt-6 text-base font-extrabold tracking-tight text-[#F8FAFC]">
              هنوز بازی موردعلاقه‌ای ذخیره نکرده‌ای
            </h2>

            <p className="mx-auto mt-2 max-w-md text-[11px] leading-6 text-slate-400">
              بازی‌ها و محصولات دیجیتالی که دوست داری رو به علاقه‌مندی‌ها
              اضافه کن تا بعداً راحت‌تر پیداشون کنی.
            </p>

            <Link
              href="/products"
              className="
                mt-7
                inline-flex
                h-11
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-[#7C3AED]
                to-[#8B5CF6]
                px-6
                text-[11px]
                font-bold
                text-[#F8FAFC]
                transition-all
                duration-200
                hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
                active:scale-[0.98]
              "
            >
              مشاهده بازی‌ها
            </Link>
          </div>
        )}

        {/* Products */}
        {!loading && !error && favorites.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {favorites.map((favorite) => (
                <div key={favorite.id} className="relative">
                  <ProductCard product={favorite.product} />

                  {/* Remove button */}
                  <button
                    type="button"
                    aria-label="حذف از علاقه‌مندی‌ها"
                    onClick={() =>
                      handleRemoveFavorite(favorite.productId)
                    }
                    className="
                      absolute
                      right-3
                      top-3
                      z-10
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-[#EF4444]/40
                      bg-[#0F1726]/95
                      text-[#EF4444]
                      backdrop-blur-md
                      transition-all
                      duration-200
                      hover:scale-105
                      hover:bg-[#EF4444]/20
                      hover:text-[#F8FAFC]
                      active:scale-95
                    "
                  >
                    <Heart size={15} className="fill-current" />
                  </button>
                </div>
              ))}
            </div>

            {/* Sentinel */}
            {hasMore && (
              <div
                ref={loadMoreRef}
                className="flex min-h-24 items-center justify-center"
              >
                {loadingMore && (
                  <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
                    <Loader2 size={15} className="animate-spin text-[#22D3EE]" />
                    در حال دریافت محصولات بیشتر...
                  </div>
                )}
              </div>
            )}

            {/* End of list */}
            {!hasMore && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#243047]" />
                <p className="text-[11px] font-medium text-slate-500">
                  همه محصولات نمایش داده شدند
                </p>
                <span className="h-px w-8 bg-[#243047]" />
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}