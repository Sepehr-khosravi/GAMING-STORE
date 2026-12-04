"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Package,
  Flame,
  Sparkles,
} from "lucide-react";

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
  category?: { id: number; name: string; slug: string } | null;
};

function formatPrice(price: number | string) {
  return new Intl.NumberFormat("fa-IR").format(Math.round(Number(price)));
}

export default function PopularProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchPopularProducts = async () => {
      try {
        setLoading(true);

        const response = await fetch("/api/products/popular");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);
        setError(null);
      } catch (err) {
        setError("خطا در دریافت محصولات");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularProducts();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;

    const scrollAmount = 220;
    const currentScroll = scrollContainerRef.current.scrollLeft;

    const targetScroll =
      direction === "left"
        ? currentScroll - scrollAmount
        : currentScroll + scrollAmount;

    scrollContainerRef.current.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  };

  if (loading) {
    return (
      <section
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
        <div className="pointer-events-none absolute -left-40 top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[#7C3AED]/[0.06] blur-[110px]" />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Skeleton
                width={40}
                height={40}
                borderRadius={12}
                baseColor="#162033"
                highlightColor="#1C2940"
              />

              <div className="space-y-1.5">
                <Skeleton
                  width={145}
                  height={17}
                  borderRadius={5}
                  baseColor="#162033"
                  highlightColor="#1C2940"
                />
                <Skeleton
                  width={115}
                  height={10}
                  borderRadius={5}
                  baseColor="#162033"
                  highlightColor="#1C2940"
                />
              </div>
            </div>

            <div className="hidden gap-2 md:flex">
              <Skeleton
                width={34}
                height={34}
                borderRadius={10}
                baseColor="#162033"
                highlightColor="#1C2940"
              />
              <Skeleton
                width={34}
                height={34}
                borderRadius={10}
                baseColor="#162033"
                highlightColor="#1C2940"
              />
            </div>
          </div>

          {/* Products */}
          <div
            dir="rtl"
            className="
              flex
              gap-3
              overflow-hidden
              pb-2
              sm:gap-4
            "
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="
                  w-[150px]
                  shrink-0
                  overflow-hidden
                  rounded-2xl
                  border
                  border-[#243047]
                  bg-[#0F1726]
                  sm:w-[170px]
                "
              >
                <Skeleton
                  height={150}
                  borderRadius={0}
                  baseColor="#162033"
                  highlightColor="#1C2940"
                />

                <div className="space-y-2 p-3">
                  <Skeleton
                    width="45%"
                    height={8}
                    borderRadius={4}
                    baseColor="#162033"
                    highlightColor="#1C2940"
                  />

                  <Skeleton
                    count={2}
                    height={10}
                    borderRadius={4}
                    baseColor="#162033"
                    highlightColor="#1C2940"
                  />

                  <Skeleton
                    width="65%"
                    height={16}
                    borderRadius={4}
                    baseColor="#162033"
                    highlightColor="#1C2940"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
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
        <div className="relative mx-auto flex min-h-[220px] w-full max-w-7xl items-center justify-center px-4 py-10">
          <div className="w-full max-w-sm rounded-2xl border border-[#EF4444]/20 bg-[#0F1726] p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/10">
              <Package className="h-5 w-5 text-[#EF4444]" />
            </div>

            <p className="text-sm font-bold text-white">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="
                mt-4
                rounded-xl
                border
                border-[#7C3AED]/40
                bg-[#7C3AED]/10
                px-5
                py-2.5
                text-xs
                font-bold
                text-[#C4B5FD]
                transition-all
                duration-200
                hover:border-[#7C3AED]/60
                hover:bg-[#7C3AED]/20
                hover:text-white
              "
            >
              تلاش مجدد
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section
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
      {/* Ambient Glow */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full bg-[#7C3AED]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[#22D3EE]/[0.035] blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between gap-4 md:mb-7">
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-10
                w-10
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
              <Flame className="h-[19px] w-[19px] text-[#A78BFA]" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                  محبوب‌ترین بازی‌ها
                </h2>

                <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
              </div>

              <p className="mt-0.5 text-[11px] font-medium text-slate-500 sm:text-xs">
                بازی‌هایی که بیشتر از همه انتخاب شده‌اند
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="حرکت به سمت راست"
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                border
                border-[#243047]
                bg-[#0F1726]
                text-slate-400
                transition-all
                duration-200
                hover:border-[#7C3AED]/40
                hover:bg-[#162033]
                hover:text-[#A78BFA]
                active:scale-95
              "
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="حرکت به سمت چپ"
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                border
                border-[#243047]
                bg-[#0F1726]
                text-slate-400
                transition-all
                duration-200
                hover:border-[#22D3EE]/30
                hover:bg-[#162033]
                hover:text-[#22D3EE]
                active:scale-95
              "
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Products */}
        <div
          ref={scrollContainerRef}
          dir="rtl"
          className="
            flex
            gap-3
            overflow-x-auto
            scroll-smooth
            pb-2
            sm:gap-4
          "
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {products.map((product) => (
            <PopularProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="mt-4 flex justify-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="حرکت به سمت راست"
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              border
              border-[#243047]
              bg-[#0F1726]
              text-slate-400
              transition-all
              duration-200
              hover:border-[#7C3AED]/40
              hover:text-[#A78BFA]
              active:scale-95
            "
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="حرکت به سمت چپ"
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              border
              border-[#243047]
              bg-[#0F1726]
              text-slate-400
              transition-all
              duration-200
              hover:border-[#22D3EE]/30
              hover:text-[#22D3EE]
              active:scale-95
            "
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

function PopularProductCard({ product }: { product: Product }) {
  const price = Number(product.price) || 0;

  const discountPercentage = Math.min(
    100,
    Math.max(0, Number(product.offer) || 0)
  );

  const hasOffer = discountPercentage > 0 && price > 0;

  const discountAmount = hasOffer
    ? (price * discountPercentage) / 100
    : 0;

  const finalPrice = hasOffer
    ? price - discountAmount
    : price;

  const hasImage =
    Array.isArray(product.images) &&
    product.images.length > 0 &&
    Boolean(product.images[0]);

  return (
    <Link
      href={`/products/${product.id}`}
      className="
        group
        w-[150px]
        shrink-0
        sm:w-[170px]
      "
    >
      <article
        className="
          relative
          overflow-hidden
          rounded-2xl
          border
          border-[#243047]
          bg-[#0F1726]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-[#7C3AED]/50
          hover:shadow-[0_14px_40px_rgba(0,0,0,0.28),0_0_24px_rgba(124,58,237,0.08)]
        "
      >
        {/* Image */}
        <div
          className="
            relative
            aspect-square
            overflow-hidden
            bg-[#162033]
          "
        >
          {/* Image Glow */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#7C3AED]/[0.04] via-transparent to-[#22D3EE]/[0.03]" />

          {hasImage ? (
            <img
              src={product.images[0]}
              alt={product.title}
              loading="lazy"
              className="
                relative
                h-full
                w-full
                object-contain
                p-3
                transition-transform
                duration-500
                ease-out
                group-hover:scale-105
              "
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#243047] bg-[#0F1726]">
                <Package className="h-6 w-6 text-slate-600" />
              </div>
            </div>
          )}

          {/* Bottom Image Gradient */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F1726] to-transparent opacity-80" />

          {/* Discount Badge */}
          {hasOffer && (
            <div
              className="
                absolute
                right-2
                top-2
                flex
                items-center
                rounded-lg
                border
                border-[#EF4444]/20
                bg-[#EF4444]/90
                px-1.5
                py-1
                text-[9px]
                font-extrabold
                text-white
                shadow-[0_4px_14px_rgba(239,68,68,0.18)]
                backdrop-blur-sm
              "
            >
              {formatPrice(discountPercentage)}٪ تخفیف
            </div>
          )}

          {/* Featured Badge */}
          {product.isFeatured && (
            <div
              className="
                absolute
                left-2
                top-2
                flex
                items-center
                gap-1
                rounded-lg
                border
                border-[#FACC15]/20
                bg-[#0F1726]/90
                px-1.5
                py-1
                text-[8px]
                font-extrabold
                text-[#FACC15]
                backdrop-blur-sm
              "
            >
              <Star
                className="h-2.5 w-2.5"
                fill="currentColor"
              />
              ویژه
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3">
          {/* Category */}
          {product.category?.name && (
            <p className="mb-1 truncate text-[8px] font-semibold text-[#22D3EE]/70 sm:text-[9px]">
              {product.category.name}
            </p>
          )}

          {/* Title */}
          <h3
            className="
              mb-2
              min-h-[30px]
              line-clamp-2
              text-[10px]
              font-bold
              leading-[1.6]
              text-slate-200
              transition-colors
              duration-200
              group-hover:text-white
              sm:text-[11px]
            "
          >
            {product.title}
          </h3>

          {/* Stock */}
          <div className="mb-2 flex items-center gap-1.5 text-[8px] font-medium text-slate-500 sm:text-[9px]">
            <Package className="h-2.5 w-2.5 text-slate-600 sm:h-3 sm:w-3" />

            <span>
              {product.count > 0
                ? `${formatPrice(product.count)} عدد`
                : "ناموجود"}
            </span>

            {product.count > 0 && (
              <span className="mr-auto h-1.5 w-1.5 rounded-full bg-[#22C55E] shadow-[0_0_7px_rgba(34,197,94,0.5)]" />
            )}
          </div>

          {/* Divider */}
          <div className="mb-2.5 h-px bg-[#243047]" />

          {/* Price */}
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0">
              {hasOffer ? (
                <div className="mb-0.5 text-[8px] font-medium text-slate-600 line-through sm:text-[9px]">
                  {formatPrice(price)}
                </div>
              ) : (
                <div className="mb-0.5 h-[11px]" />
              )}

              <div className="flex items-baseline gap-1">
                <span className="truncate text-[12px] font-extrabold tracking-tight text-white sm:text-sm">
                  {formatPrice(finalPrice)}
                </span>

                <span className="text-[7px] font-medium text-slate-500 sm:text-[8px]">
                  تومان
                </span>
              </div>
            </div>

            {/* Arrow */}
            <div
              className="
                flex
                h-7
                w-7
                shrink-0
                items-center
                justify-center
                rounded-lg
                border
                border-[#243047]
                bg-[#162033]
                transition-all
                duration-300
                group-hover:border-[#7C3AED]/40
                group-hover:bg-[#7C3AED]/15
              "
            >
              <ChevronLeft
                className="
                  h-3.5
                  w-3.5
                  text-slate-500
                  transition-all
                  duration-300
                  group-hover:-translate-x-0.5
                  group-hover:text-[#A78BFA]
                "
              />
            </div>
          </div>
        </div>

        {/* Hover Accent */}
        <div
          className="
            pointer-events-none
            absolute
            bottom-0
            left-1/2
            h-0.5
            w-0
            -translate-x-1/2
            rounded-full
            bg-gradient-to-r
            from-[#7C3AED]
            to-[#22D3EE]
            transition-all
            duration-300
            group-hover:w-1/2
          "
        />
      </article>
    </Link>
  );
}
