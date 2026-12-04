"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Package,
  Star,
  ChevronRight,
  ChevronLeft,
  Gamepad2,
  Sparkles,
  ArrowUpLeft,
} from "lucide-react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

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

type CategoryWithProducts = Category & {
  products: Product[];
};

function formatPrice(price: number | string) {
  return new Intl.NumberFormat("fa-IR").format(
    Math.round(Number(price))
  );
}

export default function CategoryProductsSection() {
  const [categoriesWithProducts, setCategoriesWithProducts] = useState<
    CategoryWithProducts[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const categoriesRes = await fetch("/api/categories");

        if (!categoriesRes.ok) {
          throw new Error("Failed to fetch categories");
        }

        const categoriesData = await categoriesRes.json();

        const categories = Array.isArray(categoriesData)
          ? categoriesData
          : categoriesData.categories ?? [];

        const productsRes = await fetch("/api/products?limit=100");

        if (!productsRes.ok) {
          throw new Error("Failed to fetch products");
        }

        const productsData = await productsRes.json();
        const products = productsData.products || [];

        const categoriesMap = new Map<number, CategoryWithProducts>();

        categories.forEach((category: Category) => {
          categoriesMap.set(category.id, {
            ...category,
            products: [],
          });
        });

        products.forEach((product: Product) => {
          if (
            product.category &&
            categoriesMap.has(product.category.id)
          ) {
            const category = categoriesMap.get(
              product.category.id
            )!;

            category.products.push(product);
          }
        });

        const result = Array.from(categoriesMap.values()).filter(
          (category) => category.products.length > 0
        );

        setCategoriesWithProducts(result);
        setError(null);
      } catch (err) {
        setError("خطا در دریافت اطلاعات");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <CategoryProductsSkeleton />;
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
        <div className="pointer-events-none absolute -right-40 top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[#7C3AED]/[0.05] blur-[110px]" />

        <div className="relative z-10 mx-auto flex min-h-[240px] max-w-7xl items-center justify-center px-5 py-10 sm:px-6 lg:px-8">
          <div className="w-full max-w-sm rounded-2xl border border-[#243047] bg-[#0F1726] p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/10">
              <Package className="h-5 w-5 text-[#EF4444]" />
            </div>

            <p className="mt-4 text-sm font-bold text-white">
              {error}
            </p>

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

  if (categoriesWithProducts.length === 0) {
    return (
      <section
        dir="rtl"
        className="
          w-full
          border-y
          border-[#243047]/60
          bg-[#080D18]
        "
      >
        <div className="mx-auto max-w-7xl px-5 py-12 text-center sm:px-6 lg:px-8">
          <Gamepad2 className="mx-auto h-8 w-8 text-slate-700" />

          <p className="mt-3 text-sm font-medium text-slate-500">
            هنوز محصولی برای نمایش وجود ندارد
          </p>
        </div>
      </section>
    );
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
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[320px] w-[320px] rounded-full bg-[#7C3AED]/[0.055] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-[280px] w-[280px] rounded-full bg-[#22D3EE]/[0.03] blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-6 md:py-12 lg:px-8">
        {/* Main Header */}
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
                  محصولات بازی
                </h2>

                <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
              </div>

              <p className="mt-1 text-[11px] font-medium text-slate-500 sm:text-xs">
                بازی، اکانت و محصولات دیجیتال مورد علاقه‌ات
              </p>
            </div>
          </div>

          <Link
            href="/products"
            className="
              hidden
              items-center
              gap-1.5
              rounded-xl
              border
              border-[#243047]
              bg-[#0F1726]
              px-3.5
              py-2.5
              text-[11px]
              font-bold
              text-slate-400
              transition-all
              duration-200
              hover:border-[#7C3AED]/40
              hover:bg-[#162033]
              hover:text-white
              sm:flex
            "
          >
            مشاهده همه
            <ChevronLeft className="h-3.5 w-3.5 text-[#22D3EE]" />
          </Link>
        </div>

        {/* Categories */}
        <div className="space-y-10">
          {categoriesWithProducts.map((category, index) => (
            <CategoryRow
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryRow({
  category,
  index,
}: {
  category: CategoryWithProducts;
  index: number;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const displayProducts = category.products.slice(0, 8);

  const scrollToLeft = () => {
    scrollRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollToRight = () => {
    scrollRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {/* Category Header */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center
              rounded-lg
              border
              border-[#243047]
              bg-[#0F1726]
            "
          >
            <Gamepad2
              className="h-4 w-4 text-[#A78BFA]"
              strokeWidth={1.7}
            />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-extrabold text-white sm:text-base">
              {category.name}
            </h3>

            <p className="mt-0.5 text-[9px] font-medium text-slate-600 sm:text-[10px]">
              {formatPrice(category.products.length)} محصول
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={`/products?category=${encodeURIComponent(
              category.slug
            )}`}
            className="
              hidden
              items-center
              gap-1
              text-[10px]
              font-bold
              text-slate-500
              transition-colors
              hover:text-[#22D3EE]
              sm:flex
            "
          >
            مشاهده همه
            <ArrowUpLeft className="h-3 w-3" />
          </Link>

          {/* Navigation */}
          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={scrollToRight}
              aria-label="اسکرول به راست"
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
                text-slate-500
                transition-all
                duration-200
                hover:border-[#7C3AED]/40
                hover:bg-[#162033]
                hover:text-[#A78BFA]
                active:scale-95
              "
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={scrollToLeft}
              aria-label="اسکرول به چپ"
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
                text-slate-500
                transition-all
                duration-200
                hover:border-[#22D3EE]/30
                hover:bg-[#162033]
                hover:text-[#22D3EE]
                active:scale-95
              "
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Accent Line */}
      <div className="mb-4 h-px w-full bg-gradient-to-l from-[#7C3AED]/35 via-[#243047] to-transparent" />

      {/* Products */}
      <div
        ref={scrollRef}
        dir="rtl"
        className="
          scrollbar-none
          -mx-4
          flex
          gap-3
          overflow-x-auto
          px-4
          pb-3
          sm:-mx-6
          sm:gap-4
          sm:px-6
        "
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {displayProducts.map((product) => (
          <div
            key={product.id}
            className="
              w-[180px]
              shrink-0
              sm:w-[220px]
              md:w-[235px]
            "
          >
            <CategoryProductCard
              product={product}
              index={index}
            />
          </div>
        ))}
      </div>

      {/* Mobile View All */}
      <div className="mt-2 flex justify-center sm:hidden">
        <Link
          href={`/products?category=${encodeURIComponent(
            category.slug
          )}`}
          className="
            flex
            items-center
            gap-1
            rounded-lg
            px-3
            py-2
            text-[10px]
            font-bold
            text-slate-500
            transition-colors
            hover:text-[#22D3EE]
          "
        >
          مشاهده همه {category.name}
          <ChevronLeft className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

function CategoryProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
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
      className="group block h-full"
    >
      <article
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
          hover:shadow-[0_18px_45px_rgba(0,0,0,0.28),0_0_25px_rgba(124,58,237,0.07)]
        "
      >
        {/* Image */}
        <div
          className="
            relative
            h-[145px]
            w-full
            shrink-0
            overflow-hidden
            bg-[#162033]
            sm:h-[175px]
          "
        >
          {/* Image Background */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#7C3AED]/[0.045] via-transparent to-[#22D3EE]/[0.025]" />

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
                group-hover:scale-[1.06]
                sm:p-4
              "
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-[#243047]
                  bg-[#0F1726]
                "
              >
                <Gamepad2 className="h-6 w-6 text-slate-600" />
              </div>
            </div>
          )}

          {/* Bottom Gradient */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F1726] to-transparent" />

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
                backdrop-blur-sm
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
                backdrop-blur-sm
                sm:text-[9px]
              "
            >
              {formatPrice(discountPercentage)}٪
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col px-3 py-3 sm:px-3.5 sm:py-3.5">
          {/* Category */}
          <div className="min-h-[14px]">
            {product.category?.name && (
              <p className="truncate text-[8px] font-bold text-[#22D3EE]/65 sm:text-[9px]">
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
          <div
            className="
              mt-2
              flex
              min-h-[15px]
              items-center
              gap-1.5
              text-[8px]
              font-medium
              text-slate-500
              sm:text-[9px]
            "
          >
            <span
              className={`
                h-1.5
                w-1.5
                shrink-0
                rounded-full
                ${
                  product.count > 0
                    ? "bg-[#22C55E] shadow-[0_0_7px_rgba(34,197,94,0.5)]"
                    : "bg-slate-600"
                }
              `}
            />

            {product.count > 0 ? (
              <span>موجود</span>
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

                  <span
                    className="
                      rounded-md
                      bg-[#EF4444]/10
                      px-1
                      py-0.5
                      text-[7px]
                      font-bold
                      text-[#F87171]
                    "
                  >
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

        {/* Bottom Accent */}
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

function CategoryProductsSkeleton() {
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
      <div className="relative mx-auto w-full max-w-7xl px-5 py-10 sm:px-6 md:py-12 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton
              width={44}
              height={44}
              borderRadius={12}
              baseColor="#162033"
              highlightColor="#1C2940"
            />

            <div>
              <Skeleton
                width={145}
                height={17}
                borderRadius={5}
                baseColor="#162033"
                highlightColor="#1C2940"
              />

              <div className="mt-1">
                <Skeleton
                  width={190}
                  height={9}
                  borderRadius={4}
                  baseColor="#162033"
                  highlightColor="#1C2940"
                />
              </div>
            </div>
          </div>

          <Skeleton
            width={85}
            height={32}
            borderRadius={9}
            baseColor="#162033"
            highlightColor="#1C2940"
          />
        </div>

        {/* Rows */}
        <div className="space-y-10">
          {Array.from({ length: 3 }).map((_, rowIndex) => (
            <div key={rowIndex}>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Skeleton
                    width={32}
                    height={32}
                    borderRadius={8}
                    baseColor="#162033"
                    highlightColor="#1C2940"
                  />

                  <div>
                    <Skeleton
                      width={105}
                      height={14}
                      borderRadius={4}
                      baseColor="#162033"
                      highlightColor="#1C2940"
                    />

                    <div className="mt-1">
                      <Skeleton
                        width={65}
                        height={8}
                        borderRadius={4}
                        baseColor="#162033"
                        highlightColor="#1C2940"
                      />
                    </div>
                  </div>
                </div>

                <div className="hidden sm:flex gap-1.5">
                  <Skeleton
                    width={32}
                    height={32}
                    borderRadius={8}
                    baseColor="#162033"
                    highlightColor="#1C2940"
                  />

                  <Skeleton
                    width={32}
                    height={32}
                    borderRadius={8}
                    baseColor="#162033"
                    highlightColor="#1C2940"
                  />
                </div>
              </div>

              <div className="mb-4 h-px bg-[#243047]" />

              <div className="flex gap-3 overflow-hidden sm:gap-4">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className="
                      w-[180px]
                      shrink-0
                      overflow-hidden
                      rounded-2xl
                      border
                      border-[#243047]
                      bg-[#0F1726]
                      sm:w-[220px]
                      md:w-[235px]
                    "
                  >
                    <Skeleton
                      height={145}
                      borderRadius={0}
                      baseColor="#162033"
                      highlightColor="#1C2940"
                    />

                    <div className="space-y-2 p-3">
                      <Skeleton
                        width="40%"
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
                        width="60%"
                        height={15}
                        borderRadius={4}
                        baseColor="#162033"
                        highlightColor="#1C2940"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
