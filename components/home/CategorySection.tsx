"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CategorySkeleton from "./CategorySkeleton";
import {
  ChevronLeft,
  Gamepad2,
  LayoutGrid,
  Sparkles,
} from "lucide-react";

type Category = {
  id: number;
  name: string;
  slug: string;
};

export default function CategorySection() {
  const [categories, setCategories] = useState<Category[]>(
    []
  );

  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] =
    useState("all");

  const categoriesRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "/api/categories",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            "Failed to fetch categories"
          );
        }

        const data = await response.json();

        const result = Array.isArray(data)
          ? data
          : data.categories ?? [];

        setCategories(result);
      } catch (error) {
        console.error(
          "Category fetch error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section
      id="categories"
      className="
        relative
        w-full
        overflow-hidden
        border-y
        border-[#243047]/60
        bg-[#080D18]
      "
    >
      {/* =========================
          Ambient background
         ========================= */}

      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-1/2
          h-[300px]
          w-[300px]
          -translate-y-1/2
          rounded-full
          bg-[#7C3AED]/[0.07]
          blur-[110px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-40
          top-1/2
          h-[280px]
          w-[280px]
          -translate-y-1/2
          rounded-full
          bg-[#22D3EE]/[0.04]
          blur-[110px]
        "
      />

      {/* =========================
          Main container
         ========================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-7xl
          px-4
          py-8
          sm:px-6
          md:py-10
          lg:px-8
          lg:py-12
        "
      >
        {/* =========================
            Header
           ========================= */}

        <div
          className="
            mb-6
            flex
            items-center
            justify-between
            gap-4
            md:mb-8
          "
        >
          <div className="flex items-center gap-3">
            {/* Icon */}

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
              <Gamepad2
                size={19}
                className="text-[#A78BFA]"
              />
            </div>

            {/* Text */}

            <div>
              <div
                className="
                  flex
                  items-center
                  gap-2
                "
              >
                <h2
                  className="
                    text-base
                    font-extrabold
                    tracking-tight
                    text-white
                    sm:text-lg
                  "
                >
                  دسته‌بندی بازی‌ها
                </h2>

                <Sparkles
                  size={13}
                  className="text-[#22D3EE]"
                />
              </div>

              <p
                className="
                  mt-0.5
                  text-[11px]
                  font-medium
                  text-slate-500
                  sm:text-xs
                "
              >
                بازی مورد علاقه‌ات رو پیدا کن
              </p>
            </div>
          </div>

          {/* Desktop all products */}

          <Link
            href="/products"
            onClick={() =>
              setActiveCategory("all")
            }
            className="
              hidden
              items-center
              gap-1.5
              rounded-lg
              px-3
              py-2
              text-xs
              font-semibold
              text-slate-400
              transition-all
              duration-200
              hover:bg-[#162033]
              hover:text-white
              sm:flex
            "
          >
            مشاهده همه
            <ChevronLeft
              size={15}
              className="text-[#22D3EE]"
            />
          </Link>
        </div>

        {/* =========================
            Categories
           ========================= */}

        {loading ? (
          <CategorySkeleton />
        ) : (
          <div
            ref={categoriesRef}
            dir="rtl"
            className="
              scrollbar-none
              -mx-4
              flex
              flex-nowrap
              items-stretch
              justify-start
              gap-3
              overflow-x-auto
              px-4
              pb-2
              sm:gap-4
              md:mx-0
              md:justify-center
              md:px-0
              md:pb-1
            "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling:
                "touch",
            }}
          >
            {/* =========================
                All products
               ========================= */}

            <Link
              href="/products"
              onClick={() =>
                setActiveCategory("all")
              }
              className="group shrink-0"
            >
              <div
                className={`
                  relative
                  flex
                  min-h-[92px]
                  min-w-[104px]
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  overflow-hidden
                  rounded-2xl
                  border
                  px-4
                  py-3
                  transition-all
                  duration-300
                  ${
                    activeCategory === "all"
                      ? `
                        border-[#7C3AED]/60
                        bg-[#7C3AED]/12
                        shadow-[0_8px_30px_rgba(124,58,237,0.14)]
                      `
                      : `
                        border-[#243047]
                        bg-[#0F1726]/80
                        hover:-translate-y-0.5
                        hover:border-[#7C3AED]/40
                        hover:bg-[#162033]
                      `
                  }
                `}
              >
                {/* Active glow */}

                {activeCategory === "all" && (
                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-0
                      bg-gradient-to-br
                      from-[#7C3AED]/10
                      via-transparent
                      to-[#22D3EE]/5
                    "
                  />
                )}

                <div
                  className={`
                    relative
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    border
                    transition-all
                    duration-300
                    ${
                      activeCategory === "all"
                        ? "border-[#7C3AED]/40 bg-[#7C3AED]/15"
                        : "border-[#243047] bg-[#162033] group-hover:border-[#7C3AED]/30"
                    }
                  `}
                >
                  <LayoutGrid
                    size={19}
                    strokeWidth={1.7}
                    className={`
                      transition-all
                      duration-300
                      ${
                        activeCategory ===
                        "all"
                          ? "text-[#A78BFA] drop-shadow-[0_0_8px_rgba(167,139,250,0.45)]"
                          : "text-slate-400 group-hover:text-[#A78BFA]"
                      }
                    `}
                  />
                </div>

                <span
                  className={`
                    relative
                    text-[11px]
                    font-bold
                    transition-colors
                    duration-300
                    ${
                      activeCategory === "all"
                        ? "text-white"
                        : "text-slate-400 group-hover:text-white"
                    }
                  `}
                >
                  همه محصولات
                </span>
              </div>
            </Link>

            {/* =========================
                Categories
               ========================= */}

            {categories.map((category) => {
              const isActive =
                activeCategory ===
                category.slug;

              return (
                <Link
                  key={category.id}
                  href={`/products?category=${encodeURIComponent(
                    category.slug
                  )}`}
                  onClick={() =>
                    setActiveCategory(
                      category.slug
                    )
                  }
                  className="group shrink-0"
                >
                  <div
                    className={`
                      relative
                      flex
                      min-h-[92px]
                      min-w-[104px]
                      flex-col
                      items-center
                      justify-center
                      gap-2
                      overflow-hidden
                      rounded-2xl
                      border
                      px-4
                      py-3
                      transition-all
                      duration-300
                      ${
                        isActive
                          ? `
                            border-[#7C3AED]/60
                            bg-[#7C3AED]/12
                            shadow-[0_8px_30px_rgba(124,58,237,0.14)]
                          `
                          : `
                            border-[#243047]
                            bg-[#0F1726]/80
                            hover:-translate-y-0.5
                            hover:border-[#7C3AED]/40
                            hover:bg-[#162033]
                          `
                      }
                    `}
                  >
                    {/* Gradient glow */}

                    {isActive && (
                      <div
                        className="
                          pointer-events-none
                          absolute
                          inset-0
                          bg-gradient-to-br
                          from-[#7C3AED]/10
                          via-transparent
                          to-[#22D3EE]/5
                        "
                      />
                    )}

                    {/* Icon */}

                    <div
                      className={`
                        relative
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        border
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? "border-[#7C3AED]/40 bg-[#7C3AED]/15"
                            : "border-[#243047] bg-[#162033] group-hover:border-[#7C3AED]/30"
                        }
                      `}
                    >
                      <Gamepad2
                        size={19}
                        strokeWidth={1.7}
                        className={`
                          transition-all
                          duration-300
                          ${
                            isActive
                              ? "text-[#A78BFA] drop-shadow-[0_0_8px_rgba(167,139,250,0.45)]"
                              : "text-slate-400 group-hover:text-[#A78BFA]"
                          }
                        `}
                      />
                    </div>

                    {/* Name */}

                    <span
                      className={`
                        relative
                        max-w-[82px]
                        truncate
                        text-center
                        text-[11px]
                        font-bold
                        leading-tight
                        transition-colors
                        duration-300
                        ${
                          isActive
                            ? "text-white"
                            : "text-slate-400 group-hover:text-white"
                        }
                      `}
                    >
                      {category.name}
                    </span>

                    {/* Active indicator */}

                    {isActive && (
                      <span
                        className="
                          absolute
                          bottom-0
                          left-1/2
                          h-0.5
                          w-8
                          -translate-x-1/2
                          rounded-full
                          bg-gradient-to-r
                          from-[#7C3AED]
                          to-[#22D3EE]
                        "
                      />
                    )}
                  </div>
                </Link>
              );
            })}

            {/* =========================
                More
               ========================= */}

            <Link
              href="/products"
              onClick={() =>
                setActiveCategory("all")
              }
              className="group shrink-0"
            >
              <div
                className="
                  flex
                  min-h-[92px]
                  min-w-[104px]
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  border
                  border-[#243047]
                  bg-[#0F1726]/80
                  px-4
                  py-3
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:border-[#22D3EE]/30
                  hover:bg-[#162033]
                "
              >
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-[#243047]
                    bg-[#162033]
                    transition-all
                    duration-300
                    group-hover:border-[#22D3EE]/30
                    group-hover:bg-[#22D3EE]/5
                  "
                >
                  <ChevronLeft
                    size={19}
                    className="
                      text-slate-400
                      transition-all
                      duration-300
                      group-hover:-translate-x-0.5
                      group-hover:text-[#22D3EE]
                    "
                  />
                </div>

                <span
                  className="
                    text-[11px]
                    font-bold
                    text-slate-400
                    transition-colors
                    duration-300
                    group-hover:text-white
                  "
                >
                  مشاهده بیشتر
                </span>
              </div>
            </Link>
          </div>
        )}

        {/* Mobile hint */}

        {!loading && categories.length > 4 && (
          <div
            className="
              mt-3
              flex
              items-center
              justify-center
              gap-1.5
              text-[10px]
              font-medium
              text-slate-600
              sm:hidden
            "
          >
            <span>برای دیدن دسته‌های بیشتر</span>
            <ChevronLeft size={11} />
            <span>بکشید</span>
          </div>
        )}
      </div>
    </section>
  );
}
