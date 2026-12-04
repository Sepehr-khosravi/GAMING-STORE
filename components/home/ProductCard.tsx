"use client";

import Link from "next/link";
import Skeleton from "react-loading-skeleton";
import {
Star,
Gamepad2,
ChevronLeft,
Zap,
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
isFeatured: boolean;
isActive: boolean;
category?: {
id: number;
name: string;
slug: string;
} | null;
};

type ProductCardProps = {
product: Product;
};

function formatPrice(price: number | string) {
return new Intl.NumberFormat("fa-IR").format(
Math.round(Number(price))
);
}

export default function ProductCard({
product,
}: ProductCardProps) {
const price = Number(product.price) || 0;

const discountPercentage = Math.min(
100,
Math.max(0, Number(product.offer) || 0)
);

const hasOffer =
discountPercentage > 0 && price > 0;

const finalPrice = hasOffer
? price - (price * discountPercentage) / 100
: price;

const hasImage =
Array.isArray(product.images) &&
product.images.length > 0 &&
Boolean(product.images[0]);

return (
<Link
href={`/products/${product.id}`}
aria-label={`مشاهده ${product.title}`}
className="group block h-full"
> <article
     className="
       relative
       flex
       h-full
       flex-col
       overflow-hidden
       rounded-2xl
       border
       border-[#243047]
       bg-[#0F1726]
       transition-all
       duration-300
       ease-out
       hover:-translate-y-1
       hover:border-[#7C3AED]/45
       hover:shadow-[0_18px_45px_rgba(0,0,0,0.28),0_0_25px_rgba(124,58,237,0.08)]
     "
   >
{/* IMAGE */} <div
       className="
         relative
         h-[145px]
         w-full
         shrink-0
         overflow-hidden
         bg-[#162033]
         sm:h-[175px]
         md:h-[195px]
       "
     >
{/* Gaming ambient glow */} <div className="pointer-events-none absolute -left-10 -top-10 h-24 w-24 rounded-full bg-[#7C3AED]/10 blur-3xl transition-all duration-500 group-hover:bg-[#7C3AED]/20" />


      <div className="pointer-events-none absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-[#22D3EE]/5 blur-3xl transition-all duration-500 group-hover:bg-[#22D3EE]/10" />

      {hasImage ? (
        <img
          src={normalizeImageUrl(product.images[0])}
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
            group-hover:scale-[1.06]
            sm:p-4
          "
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#243047] bg-[#0F1726]">
            <Gamepad2
              className="h-6 w-6 text-slate-600"
              strokeWidth={1.6}
            />
          </div>
        </div>
      )}

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F1726] to-transparent" />

      {/* Featured */}
      {product.isFeatured && (
        <div
          className="
            absolute
            right-2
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
            backdrop-blur-md
            sm:text-[9px]
          "
        >
          <Star
            className="h-2.5 w-2.5"
            fill="currentColor"
          />
          ویژه
        </div>
      )}

      {/* Discount */}
      {hasOffer && (
        <div
          className="
            absolute
            left-2
            top-2
            rounded-lg
            border
            border-[#EF4444]/20
            bg-[#EF4444]/90
            px-1.5
            py-1
            text-[8px]
            font-extrabold
            text-white
            shadow-[0_4px_14px_rgba(239,68,68,0.16)]
            backdrop-blur-md
            sm:text-[9px]
          "
        >
          {formatPrice(discountPercentage)}٪
        </div>
      )}
    </div>

    {/* CONTENT */}
    <div className="flex flex-1 flex-col px-3 py-3 sm:px-3.5 sm:py-3.5">
      {/* Category */}
      <div className="min-h-[14px]">
        {product.category?.name && (
          <p className="truncate text-[8px] font-bold text-[#22D3EE]/70 sm:text-[9px]">
            {product.category.name}
          </p>
        )}
      </div>

      {/* Title */}
      <h3
        className="
          mt-1
          line-clamp-2
          min-h-[34px]
          text-[11px]
          font-extrabold
          leading-5
          text-slate-200
          transition-colors
          duration-200
          group-hover:text-white
          sm:min-h-[38px]
          sm:text-xs
        "
      >
        {product.title}
      </h3>

      {/* Availability */}
      <div className="mt-2 flex min-h-[14px] items-center gap-1.5 text-[8px] font-medium sm:text-[9px]">
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            product.count > 0
              ? "bg-[#22C55E] shadow-[0_0_7px_rgba(34,197,94,0.55)]"
              : "bg-slate-600"
          }`}
        />

        {product.count > 0 ? (
          <>
            <span className="text-slate-500">
              موجود
            </span>

            <span className="text-slate-700">
              •
            </span>

            <span className="text-slate-600">
              {formatPrice(product.count)} عدد
            </span>
          </>
        ) : (
          <span className="text-slate-600">
            ناموجود
          </span>
        )}
      </div>

      {/* Divider */}
      <div className="my-2.5 h-px bg-[#243047]" />

      {/* Price */}
      <div className="mt-auto flex items-end justify-between gap-2">
        <div className="min-w-0">
          {hasOffer ? (
            <div className="flex items-center gap-1.5">
              <p className="text-[8px] font-medium text-slate-600 line-through sm:text-[9px]">
                {formatPrice(price)}
              </p>

              <span className="rounded-md bg-[#EF4444]/10 px-1 py-0.5 text-[7px] font-bold text-[#F87171]">
                {formatPrice(discountPercentage)}٪
              </span>
            </div>
          ) : (
            <div className="h-[12px]" />
          )}

          <div className="mt-0.5 flex items-baseline gap-1">
            <span className="truncate text-[13px] font-extrabold tracking-tight text-white sm:text-sm">
              {formatPrice(finalPrice)}
            </span>

            <span className="text-[7px] font-medium text-slate-600 sm:text-[8px]">
              تومان
            </span>
          </div>
        </div>

        {/* CTA */}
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

    {/* Gaming bottom accent */}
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
