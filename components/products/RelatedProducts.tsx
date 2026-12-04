"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Gamepad2,
  Package,
} from "lucide-react";

import { normalizeImageUrl } from "@/app/lib/common/imageNormalizer";

type Product = {
  id: number;
  title: string;
  slug: string;
  price: number | string;
  offer?: number | string | null;
  images: string[];
  count: number;
  purchaseCount: number;
  isFeatured: boolean;
  isActive: boolean;
  categoryId: number;
};

type ProductsResponse = {
  products: Product[];
  nextCursor: number | null;
  hasNextPage: boolean;
};

function formatPrice(value: number | string) {
  return new Intl.NumberFormat("fa-IR").format(Number(value));
}

export default function RelatedProducts({
  categoryId,
  currentProductId,
}: {
  categoryId: number;
  currentProductId: number;
}) {
  const [products, setProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadRelatedProducts() {
      setLoading(true);
      setError(false);

      try {
        const params = new URLSearchParams();

        params.set("categoryId", String(categoryId));
        params.set("limit", "8");
        params.set("sort", "newest");

        const response = await fetch(
          `/api/products?${params.toString()}`,
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch related products");
        }

        const data: ProductsResponse = await response.json();

        if (cancelled) return;

        const relatedProducts = (data.products ?? []).filter(
          (product) => product.id !== currentProductId
        );

        setProducts(relatedProducts);
      } catch (error) {
        console.error("Related products error:", error);

        if (!cancelled) {
          setError(true);
          setProducts([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadRelatedProducts();

    return () => {
      cancelled = true;
    };
  }, [categoryId, currentProductId]);

  return (
    <section
      dir="rtl"
      className="
        relative
        mt-20
        border-t
        border-[#243047]
        pt-12
      "
    >
      {/* Header */}
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="
                h-[3px]
                w-6
                rounded-full
                bg-gradient-to-r
                from-[#7C3AED]
                to-[#22D3EE]
              "
            />

            <span
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-[#22D3EE]
              "
            >
              Related
            </span>
          </div>

          <h2
            className="
              mt-3
              text-xl
              font-extrabold
              tracking-tight
              text-[#F8FAFC]
              sm:text-2xl
            "
          >
            بازی‌های مشابه
          </h2>

          <p className="mt-2 text-xs text-slate-400 sm:text-sm">
            محصولات دیگری از همین دسته‌بندی
          </p>
        </div>

        {!loading && products.length > 0 && (
          <Link
            href={`/products?categoryId=${categoryId}`}
            className="
              hidden
              items-center
              gap-1.5
              text-[11px]
              font-bold
              text-[#22D3EE]
              transition-colors
              duration-200
              hover:text-[#F8FAFC]
              sm:flex
            "
          >
            مشاهده همه

            <ArrowLeft size={13} />
          </Link>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="
                overflow-hidden
                rounded-2xl
                border
                border-[#243047]
                bg-[#0F1726]
                p-3
                animate-pulse
              "
            >
              <div className="aspect-square rounded-xl bg-[#162033]" />

              <div className="mt-3 h-3 w-4/5 rounded bg-[#162033]" />

              <div className="mt-2 h-3 w-2/5 rounded bg-[#162033]" />
            </div>
          ))}
        </div>
      )}

      {/* Error / Empty */}
      {!loading && (error || products.length === 0) && (
        <div
          className="
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
            px-5
            py-12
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
              rounded-xl
              border
              border-[#7C3AED]/30
              bg-[#7C3AED]/10
              text-[#7C3AED]
            "
          >
            <Gamepad2 size={20} />
          </div>

          <h3 className="mt-4 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
            بازی مرتبطی پیدا نشد
          </h3>

          <p className="mt-2 text-[11px] leading-6 text-slate-400">
            در حال حاضر بازی دیگری از این دسته‌بندی موجود نیست.
          </p>
        </div>
      )}

      {/* Products */}
      {!loading && products.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product) => {
              const price = Number(product.price);

              const offer =
                product.offer !== null && product.offer !== undefined
                  ? Number(product.offer)
                  : null;

              const hasOffer = offer !== null && offer < price;

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="
                    group
                    block
                    rounded-2xl
                    border
                    border-[#243047]
                    bg-[#0F1726]
                    p-2.5
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-[#7C3AED]/45
                    hover:shadow-[0_18px_45px_rgba(0,0,0,0.28),0_0_25px_rgba(124,58,237,0.08)]
                  "
                >
                  {/* Image */}
                  <div
                    className="
                      relative
                      aspect-square
                      overflow-hidden
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                    "
                  >
                    {product.images?.length > 0 ? (
                      <img
                        src={normalizeImageUrl(product.images[0])}
                        alt={product.title}
                        loading="lazy"
                        className="
                          h-full
                          w-full
                          object-contain
                          transition-transform
                          duration-500
                          group-hover:scale-[1.05]
                        "
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Gamepad2
                          size={26}
                          className="text-[#7C3AED]/40"
                        />
                      </div>
                    )}

                    {product.isFeatured && (
                      <span
                        className="
                          absolute
                          right-2.5
                          top-2.5
                          flex
                          items-center
                          gap-1
                          rounded-full
                          border
                          border-[#FACC15]/30
                          bg-[#FACC15]/10
                          px-2
                          py-0.5
                          text-[9px]
                          font-bold
                          text-[#FACC15]
                          backdrop-blur-sm
                        "
                      >
                        ویژه
                      </span>
                    )}

                    {hasOffer && (
                      <span
                        className="
                          absolute
                          left-2.5
                          top-2.5
                          rounded-full
                          border
                          border-[#EF4444]/30
                          bg-[#EF4444]/15
                          px-2
                          py-0.5
                          text-[9px]
                          font-bold
                          text-[#EF4444]
                          backdrop-blur-sm
                        "
                      >
                        تخفیف
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="mt-2.5 px-1 pb-1">
                    <h3
                      className="
                        line-clamp-1
                        text-[13px]
                        font-bold
                        tracking-tight
                        text-[#F8FAFC]
                        transition-colors
                        duration-200
                        group-hover:text-[#22D3EE]
                      "
                    >
                      {product.title}
                    </h3>

                    <div className="mt-1.5">
                      {hasOffer ? (
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span
                            className="
                              text-sm
                              font-extrabold
                              tracking-tight
                              text-[#22D3EE]
                            "
                          >
                            {formatPrice(offer!)}

                            <span className="mr-1 text-[9px] font-medium text-slate-500">
                              تومان
                            </span>
                          </span>

                          <span
                            className="
                              text-[10px]
                              font-medium
                              text-slate-500
                              line-through
                            "
                          >
                            {formatPrice(price)}
                          </span>
                        </div>
                      ) : (
                        <span
                          className="
                            text-sm
                            font-extrabold
                            tracking-tight
                            text-[#F8FAFC]
                          "
                        >
                          {formatPrice(price)}

                          <span className="mr-1 text-[9px] font-medium text-slate-500">
                            تومان
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Mobile */}
          <Link
            href={`/products?categoryId=${categoryId}`}
            className="
              mt-6
              flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-[#243047]
              bg-[#162033]
              py-3
              text-[11px]
              font-bold
              text-slate-300
              transition-all
              duration-200
              hover:border-[#7C3AED]/50
              hover:text-[#F8FAFC]
              active:scale-[0.98]
              sm:hidden
            "
          >
            مشاهده همه بازی‌های این دسته

            <ArrowLeft size={13} />
          </Link>
        </>
      )}
    </section>
  );
}