"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

const features = [
  {
    number: "01",
    title: "انتخاب هوشمند",
    description:
      "کمکت می‌کنیم بازی یا محصول دیجیتالی انتخاب کنی که واقعاً با نیاز و سبک بازیت هماهنگ باشد.",
  },
  {
    number: "02",
    title: "تنوع محصولات",
    description:
      "از بازی‌های دیجیتال و اکانت بازی تا گیفت‌کارت، پس‌پلاس و محصولات جانبی، همه‌چیز را یکجا پیدا کن.",
  },
  {
    number: "03",
    title: "خرید ساده",
    description:
      "فرآیند جستجو، انتخاب و خرید را تا جای ممکن ساده و سریع طراحی کرده‌ایم.",
  },
  {
    number: "04",
    title: "پشتیبانی واقعی",
    description:
      "اگر قبل یا بعد از خرید سؤالی داشته باشی، تیم پشتیبانی آماده کمک به توست.",
  },
];

interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
}

export default function AboutPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        setCategoriesLoading(true);

        const response = await fetch("/api/categories", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.error || "Failed to load categories");
        }

        setCategories(
          Array.isArray(data.categories) ? data.categories : []
        );
      } catch (error) {
        console.error("Load categories error:", error);

        setCategories([]);
      } finally {
        setCategoriesLoading(false);
      }
    }

    loadCategories();
  }, []);

  return (
    <main
      dir="rtl"
      className="relative min-h-screen bg-[#080D18] text-[#F8FAFC]"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -top-32
          right-0
          h-96
          w-96
          rounded-full
          bg-[#7C3AED]/[0.05]
          blur-[120px]
        "
      />

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          top-1/2
          left-0
          h-96
          w-96
          rounded-full
          bg-[#22D3EE]/[0.03]
          blur-[130px]
        "
      />

      {/* ==========================================
          Hero
      ========================================== */}

      <section className="relative border-b border-[#243047]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid items-end gap-12 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <div className="mb-6 flex items-center gap-3">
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
                  About us
                </span>
              </div>

              <h1
                className="
                  max-w-4xl
                  text-5xl
                  font-extrabold
                  leading-[1.05]
                  tracking-tight
                  text-[#F8FAFC]
                  sm:text-6xl
                  lg:text-7xl
                "
              >
                دنیای بازی،
                <br />
                <span className="text-[#7C3AED]">در دستان تو.</span>
              </h1>
            </div>

            <div className="lg:pb-2">
              <p className="text-sm leading-8 text-slate-400 sm:text-base">
                ما یک فروشگاه آنلاین برای گیمرها هستیم؛ جایی که می‌توانی
                بازی‌های دیجیتال، اکانت بازی، گیفت‌کارت و محصولات مرتبط را
                پیدا، مقایسه و با اطمینان خریداری کنی.
              </p>

              <Link
                href="/products"
                className="
                  group
                  mt-7
                  inline-flex
                  h-12
                  items-center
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
                <ArrowLeft
                  size={14}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          Intro
      ========================================== */}

      <section className="relative border-b border-[#243047]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2">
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
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.25em]
                    text-[#22D3EE]
                  "
                >
                  Our story
                </span>
              </div>

              <h2
                className="
                  mt-4
                  text-3xl
                  font-extrabold
                  tracking-tight
                  text-[#F8FAFC]
                  sm:text-4xl
                "
              >
                چرا این فروشگاه؟
              </h2>
            </div>

            <div className="space-y-6 text-xs leading-8 text-slate-400 sm:text-sm">
              <p>
                انتخاب و خرید بازی همیشه ساده نیست. قیمت‌های متفاوت،
                پلتفرم‌های مختلف و نسخه‌های متنوع باعث می‌شوند انتخاب
                بازی مناسب زمان‌بر باشد.
              </p>

              <p>
                هدف ما این است که این تجربه را ساده‌تر کنیم. بازی‌ها و
                محصولات دیجیتال را در دسته‌بندی‌های مشخص در اختیار شما
                قرار می‌دهیم تا راحت‌تر محصول مورد نظر خود را پیدا کنید.
              </p>

              <p>
                از یک بازی جدید و پرطرفدار گرفته تا اکانت بازی، گیفت‌کارت
                یا اشتراک، تلاش می‌کنیم تجربه خرید آنلاین سریع، شفاف و
                قابل اعتماد باشد.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          Stats
      ========================================== */}

      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div
            className="
              rounded-2xl
              border
              border-[#243047]
              bg-gradient-to-br
              from-[#0F1726]
              via-[#7C3AED]/[0.06]
              to-[#22D3EE]/[0.04]
              p-2
            "
          >
            <div
              className="
                grid
                grid-cols-2
                divide-x
                divide-x-reverse
                divide-[#243047]
                lg:grid-cols-4
              "
            >
              <div className="px-5 py-6 text-center sm:px-8">
                <div
                  className="
                    bg-gradient-to-br
                    from-[#7C3AED]
                    to-[#22D3EE]
                    bg-clip-text
                    text-4xl
                    font-extrabold
                    tracking-tight
                    text-transparent
                    sm:text-5xl
                  "
                >
                  100+
                </div>

                <p className="mt-3 text-[11px] font-medium text-slate-400">
                  بازی و محصول دیجیتال
                </p>
              </div>

              <div className="px-5 py-6 text-center sm:px-8">
                <div
                  className="
                    bg-gradient-to-br
                    from-[#7C3AED]
                    to-[#22D3EE]
                    bg-clip-text
                    text-4xl
                    font-extrabold
                    tracking-tight
                    text-transparent
                    sm:text-5xl
                  "
                >
                  20+
                </div>

                <p className="mt-3 text-[11px] font-medium text-slate-400">
                  دسته‌بندی
                </p>
              </div>

              <div className="px-5 py-6 text-center sm:px-8">
                <div
                  className="
                    bg-gradient-to-br
                    from-[#7C3AED]
                    to-[#22D3EE]
                    bg-clip-text
                    text-4xl
                    font-extrabold
                    tracking-tight
                    text-transparent
                    sm:text-5xl
                  "
                >
                  24/7
                </div>

                <p className="mt-3 text-[11px] font-medium text-slate-400">
                  دسترسی به فروشگاه
                </p>
              </div>

              <div className="px-5 py-6 text-center sm:px-8">
                <div
                  className="
                    bg-gradient-to-br
                    from-[#7C3AED]
                    to-[#22D3EE]
                    bg-clip-text
                    text-4xl
                    font-extrabold
                    tracking-tight
                    text-transparent
                    sm:text-5xl
                  "
                >
                  100%
                </div>

                <p className="mt-3 text-[11px] font-medium text-slate-400">
                  تمرکز روی تجربه کاربر
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          Features
      ========================================== */}

      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mb-14 max-w-2xl">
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
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-[#22D3EE]
                "
              >
                Why us
              </span>
            </div>

            <h2
              className="
                mt-4
                text-3xl
                font-extrabold
                tracking-tight
                text-[#F8FAFC]
                sm:text-4xl
              "
            >
              چیزی فراتر از یک فروشگاه بازی
            </h2>

            <p className="mt-4 text-xs leading-7 text-slate-400 sm:text-sm">
              ما فقط بازی‌ها را کنار هم قرار نداده‌ایم؛ هدفمان ساختن
              تجربه‌ای بهتر برای خرید بازی و محصولات دیجیتال است.
            </p>
          </div>

          <div className="grid border-t border-[#243047] sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="
                  group
                  border-b
                  border-[#243047]
                  px-6
                  py-8
                  transition-all
                  duration-300
                  hover:bg-[#0F1726]
                  sm:border-l
                  sm:border-[#243047]
                  sm:px-8
                  lg:border-l
                "
              >
                <span
                  className="
                    font-mono
                    text-[11px]
                    font-bold
                    text-[#22D3EE]
                  "
                >
                  {feature.number}
                </span>

                <h3 className="mt-10 text-base font-extrabold tracking-tight text-[#F8FAFC]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-slate-400 sm:text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          Categories
      ========================================== */}

      <section className="relative border-t border-[#243047] bg-[#0F1726]/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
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
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.25em]
                    text-[#22D3EE]
                  "
                >
                  Categories
                </span>
              </div>

              <h2
                className="
                  mt-4
                  text-3xl
                  font-extrabold
                  tracking-tight
                  text-[#F8FAFC]
                  sm:text-4xl
                "
              >
                برای هر سبک بازی
              </h2>
            </div>

            <Link
              href="/products"
              className="
                group
                inline-flex
                items-center
                gap-2
                text-[11px]
                font-bold
                text-[#22D3EE]
                transition-colors
                duration-200
                hover:text-[#F8FAFC]
              "
            >
              مشاهده همه دسته‌بندی‌ها
              <ArrowLeft
                size={13}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
            </Link>
          </div>

          {/* Categories */}

          {categoriesLoading ? (
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="
                    relative
                    h-36
                    overflow-hidden
                    rounded-2xl
                    border
                    border-[#243047]
                    bg-[#0F1726]
                  "
                >
                  <div
                    className="
                      absolute
                      inset-0
                      -translate-x-full
                      animate-[categoryShimmer_1.5s_infinite]
                      bg-gradient-to-r
                      from-transparent
                      via-[#7C3AED]/10
                      to-transparent
                    "
                  />

                  <div className="p-5">
                    <div className="h-3 w-6 animate-pulse rounded bg-[#162033]" />

                    <div className="mt-10 h-4 w-24 animate-pulse rounded bg-[#162033]" />

                    <div className="mt-4 h-3 w-4 animate-pulse rounded bg-[#162033]" />
                  </div>
                </div>
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div
              className="
                mt-10
                rounded-2xl
                border
                border-[#243047]
                bg-[#0F1726]
                px-6
                py-12
                text-center
              "
            >
              <p className="text-[11px] font-medium text-slate-400">
                در حال حاضر دسته‌بندی‌ای وجود ندارد.
              </p>
            </div>
          ) : (
            <div className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map((category, index) => (
                <Link
                  key={category.id}
                  href={`/products/${category.slug}`}
                  className="
                    group
                    rounded-2xl
                    border
                    border-[#243047]
                    bg-[#0F1726]
                    p-5
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:border-[#7C3AED]/45
                    hover:shadow-[0_18px_45px_rgba(0,0,0,0.28),0_0_25px_rgba(124,58,237,0.08)]
                  "
                >
                  <span
                    className="
                      font-mono
                      text-[11px]
                      font-bold
                      text-[#22D3EE]
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="mt-10 truncate text-sm font-bold tracking-tight text-[#F8FAFC]">
                    {category.name}
                  </div>

                  <ArrowLeft
                    size={16}
                    className="
                      mt-4
                      text-[#22D3EE]
                      transition-transform
                      duration-300
                      group-hover:-translate-x-1
                    "
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          CTA
      ========================================== */}

      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <div
            className="
              relative
              overflow-hidden
              rounded-2xl
              bg-gradient-to-br
              from-[#7C3AED]
              via-[#6D28D9]
              to-[#22D3EE]
              px-6
              py-16
              text-center
              text-[#F8FAFC]
              shadow-[0_30px_80px_-30px_rgba(124,58,237,0.6)]
              sm:px-10
              lg:py-24
            "
          >
            {/* Decorative rings */}
            <div
              aria-hidden
              className="
                pointer-events-none
                absolute
                -right-20
                -top-20
                h-52
                w-52
                rounded-full
                border
                border-white/20
              "
            />

            <div
              aria-hidden
              className="
                pointer-events-none
                absolute
                -bottom-24
                -left-16
                h-64
                w-64
                rounded-full
                border
                border-white/10
              "
            />

            <div className="relative">
              <div className="mx-auto mb-4 flex items-center justify-center gap-2">
                <span
                  className="
                    h-3
                    w-[3px]
                    rounded-full
                    bg-white/60
                  "
                />

                <span
                  className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.25em]
                    text-white/80
                  "
                >
                  Start shopping
                </span>
              </div>

              <h2
                className="
                  mx-auto
                  max-w-3xl
                  text-3xl
                  font-extrabold
                  tracking-tight
                  text-[#F8FAFC]
                  sm:text-5xl
                "
              >
                بازی موردعلاقه‌ات را
                <br />
                <span className="text-[#080D18]/80">پیدا کن.</span>
              </h2>

              <p
                className="
                  mx-auto
                  mt-5
                  max-w-xl
                  text-xs
                  leading-7
                  text-slate-200
                  sm:text-sm
                "
              >
                بازی‌ها و محصولات دیجیتال مختلف را بررسی کن و چیزی را
                انتخاب کن که واقعاً به کارت می‌آید.
              </p>

              <Link
                href="/products"
                className="
                  group
                  mt-8
                  inline-flex
                  h-12
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-[#F8FAFC]/25
                  bg-[#080D18]/60
                  px-7
                  text-[11px]
                  font-bold
                  text-[#F8FAFC]
                  backdrop-blur-md
                  transition-all
                  duration-200
                  hover:border-[#F8FAFC]/60
                  hover:bg-[#080D18]/80
                  active:scale-[0.98]
                "
              >
                شروع خرید
                <ArrowLeft
                  size={14}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}