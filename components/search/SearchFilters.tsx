"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

type SearchFiltersProps = {
  categories: {
    id: number;
    name: string;
  }[];
};

const sortOptions = [
  { value: "newest", label: "جدیدترین" },
  { value: "oldest", label: "قدیمی‌ترین" },
  { value: "price_asc", label: "ارزان‌ترین" },
  { value: "price_desc", label: "گران‌ترین" },
  { value: "popular", label: "محبوب‌ترین" },
];

export default function SearchFilters({
  categories,
}: SearchFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [open, setOpen] = useState(false);

  const currentSort = searchParams.get("sort") || "newest";

  const currentCategory = searchParams.get("categoryId") || "";

  const [minPrice, setMinPrice] = useState(
    searchParams.get("minPrice") || ""
  );

  const [maxPrice, setMaxPrice] = useState(
    searchParams.get("maxPrice") || ""
  );

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // وقتی فیلتر عوض می‌شود
    // pagination باید از اول شروع شود.
    params.delete("cursor");

    router.push(`/search?${params.toString()}`);
  };

  const applyPrice = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (minPrice) {
      params.set("minPrice", minPrice);
    } else {
      params.delete("minPrice");
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice);
    } else {
      params.delete("maxPrice");
    }

    params.delete("cursor");

    router.push(`/search?${params.toString()}`);
  };

  const clearFilters = () => {
    const params = new URLSearchParams();

    const query = searchParams.get("q");

    if (query) {
      params.set("q", query);
    }

    params.set("sort", "newest");

    setMinPrice("");
    setMaxPrice("");

    router.push(`/search?${params.toString()}`);
  };

  return (
    <>
      {/* Desktop */}
      <div
        className="
          hidden
          items-center
          justify-between
          gap-4
          border-b
          border-[#243047]
          pb-5
          md:flex
        "
      >
        <div className="flex items-center gap-2">
          <div
            className="
              flex
              h-10
              items-center
              gap-2
              rounded-xl
              border
              border-[#243047]
              bg-[#162033]
              px-3
              text-[11px]
              font-bold
              text-slate-400
            "
          >
            <SlidersHorizontal size={14} />
            فیلترها
          </div>

          {sortOptions.map((option) => {
            const isActive = currentSort === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => updateFilters("sort", option.value)}
                className={`
                  rounded-xl
                  border
                  px-3.5
                  py-2
                  text-[11px]
                  font-semibold
                  transition-all
                  duration-200
                  ${
                    isActive
                      ? "border-[#7C3AED]/50 bg-[#7C3AED]/10 text-[#F8FAFC] shadow-[0_0_20px_rgba(124,58,237,0.15)]"
                      : "border-[#243047] bg-[#162033] text-slate-400 hover:border-[#7C3AED]/40 hover:text-[#F8FAFC]"
                  }
                `}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="
            rounded-xl
            border
            border-[#243047]
            bg-[#162033]
            px-3.5
            py-2
            text-[11px]
            font-bold
            text-slate-300
            transition-all
            duration-200
            hover:border-[#7C3AED]/50
            hover:text-[#F8FAFC]
            active:scale-[0.98]
          "
        >
          فیلتر بیشتر
        </button>
      </div>

      {/* Mobile */}
      <div className="flex items-center justify-between md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            border
            border-[#7C3AED]/40
            bg-gradient-to-r
            from-[#7C3AED]
            to-[#8B5CF6]
            px-4
            py-2.5
            text-[11px]
            font-bold
            text-[#F8FAFC]
            transition-all
            duration-200
            hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
            active:scale-[0.97]
          "
        >
          <SlidersHorizontal size={14} />
          فیلتر و مرتب‌سازی
        </button>

        <span className="text-[11px] font-medium text-slate-500">
          {sortOptions.find((item) => item.value === currentSort)?.label}
        </span>
      </div>

      {/* Advanced filters */}
      {open && (
        <div
          className="
            mt-4
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
            p-5
          "
        >
          <div className="mb-5 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="
                    h-[3px]
                    w-5
                    rounded-full
                    bg-gradient-to-r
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
                  Filters
                </span>
              </div>

              <h3 className="mt-1.5 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
                فیلتر بازی‌ها
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="بستن فیلترها"
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-full
                border
                border-[#243047]
                bg-[#162033]
                text-slate-400
                transition-all
                duration-200
                hover:border-[#7C3AED]/50
                hover:text-[#F8FAFC]
                active:scale-90
              "
            >
              <X size={14} />
            </button>
          </div>

          {/* Sort */}
          <div>
            <div className="mb-3 flex items-center gap-2">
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

              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                مرتب‌سازی
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {sortOptions.map((option) => {
                const isActive = currentSort === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => updateFilters("sort", option.value)}
                    className={`
                      rounded-xl
                      border
                      px-3.5
                      py-2
                      text-[11px]
                      font-semibold
                      transition-all
                      duration-200
                      ${
                        isActive
                          ? "border-[#7C3AED]/50 bg-[#7C3AED]/10 text-[#F8FAFC]"
                          : "border-[#243047] bg-[#162033] text-slate-400 hover:border-[#7C3AED]/40 hover:text-[#F8FAFC]"
                      }
                    `}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category */}
          {categories.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2">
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

                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  دسته‌بندی
                </p>
              </div>

              <select
                value={currentCategory}
                onChange={(e) =>
                  updateFilters("categoryId", e.target.value)
                }
                className="
                  h-11
                  w-full
                  cursor-pointer
                  rounded-xl
                  border
                  border-[#243047]
                  bg-[#162033]
                  px-4
                  text-sm
                  font-medium
                  text-[#F8FAFC]
                  outline-none
                  transition-all
                  duration-200
                  focus:border-[#7C3AED]/60
                  focus:ring-2
                  focus:ring-[#7C3AED]/20
                "
              >
                <option value="" className="bg-[#0F1726] text-[#F8FAFC]">
                  همه دسته‌بندی‌ها
                </option>

                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id}
                    className="bg-[#0F1726] text-[#F8FAFC]"
                  >
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Price */}
          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2">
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

              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                محدوده قیمت
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="number"
                inputMode="numeric"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="حداقل قیمت"
                className="
                  h-11
                  rounded-xl
                  border
                  border-[#243047]
                  bg-[#162033]
                  px-4
                  text-sm
                  font-medium
                  text-[#F8FAFC]
                  outline-none
                  transition-all
                  duration-200
                  placeholder:text-slate-600
                  focus:border-[#7C3AED]/60
                  focus:ring-2
                  focus:ring-[#7C3AED]/20
                "
              />

              <input
                type="number"
                inputMode="numeric"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="حداکثر قیمت"
                className="
                  h-11
                  rounded-xl
                  border
                  border-[#243047]
                  bg-[#162033]
                  px-4
                  text-sm
                  font-medium
                  text-[#F8FAFC]
                  outline-none
                  transition-all
                  duration-200
                  placeholder:text-slate-600
                  focus:border-[#7C3AED]/60
                  focus:ring-2
                  focus:ring-[#7C3AED]/20
                "
              />
            </div>

            <button
              type="button"
              onClick={applyPrice}
              className="
                mt-3
                h-11
                w-full
                rounded-xl
                bg-gradient-to-r
                from-[#7C3AED]
                to-[#8B5CF6]
                text-xs
                font-bold
                text-[#F8FAFC]
                transition-all
                duration-200
                hover:from-[#8B5CF6]
                hover:to-[#7C3AED]
                hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
                active:scale-[0.98]
              "
            >
              اعمال محدوده قیمت
            </button>
          </div>

          {/* Clear */}
          <button
            type="button"
            onClick={clearFilters}
            className="
              mt-5
              w-full
              text-[11px]
              font-semibold
              text-slate-500
              transition-colors
              duration-200
              hover:text-[#F8FAFC]
            "
          >
            پاک کردن فیلترها
          </button>
        </div>
      )}
    </>
  );
}