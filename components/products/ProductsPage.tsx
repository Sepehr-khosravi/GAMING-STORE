"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Gamepad2,
  SlidersHorizontal,
  X,
} from "lucide-react";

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
  createdAt: string;
  updatedAt: string;
};

type Category = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
};

type ProductResponse = {
  products: Product[];
  nextCursor: number | null;
  hasNextPage: boolean;
};

type CategoriesResponse = {
  categories?: Category[];
};

type FilterContentProps = {
  categories: Category[];
  categoriesLoading: boolean;

  sort: string;
  categoryId: number | null;

  minPrice: string;
  maxPrice: string;

  onSortChange: (value: string) => void;
  onCategoryChange: (id: number | null) => void;

  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;

  onApplyPrice: () => void;
  onClearFilters: () => void;
};

type FilterPanelProps = {
  mounted: boolean;
  active: boolean;

  categories: Category[];
  categoriesLoading: boolean;

  sort: string;
  categoryId: number | null;

  minPrice: string;
  maxPrice: string;

  onClose: () => void;

  onSortChange: (value: string) => void;
  onCategoryChange: (id: number | null) => void;

  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;

  onApplyPrice: () => void;
  onClearFilters: () => void;
};

const LIMIT = 12;

const SORT_OPTIONS = [
  { value: "popular", label: "محبوب‌ترین" },
  { value: "newest", label: "جدیدترین" },
  { value: "oldest", label: "قدیمی‌ترین" },
  { value: "price_asc", label: "ارزان‌ترین" },
  { value: "price_desc", label: "گران‌ترین" },
];

/* =========================================================
   PRICE HELPERS
========================================================= */

function onlyEnglishDigits(value: string) {
  return value.replace(/[^0-9]/g, "");
}

function formatPricePreview(value: string) {
  const digits = onlyEnglishDigits(value);

  if (!digits) {
    return "";
  }

  return Number(digits).toLocaleString("en-US");
}

/* =========================================================
   PRICE INPUT
========================================================= */

type PriceInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

function PriceInput({
  value,
  onChange,
  placeholder,
}: PriceInputProps) {
  const formattedValue = formatPricePreview(value);

  return (
    <div>
      <div className="relative">
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          dir="ltr"
          value={value}
          onChange={(event) => {
            onChange(onlyEnglishDigits(event.target.value));
          }}
          placeholder={placeholder}
          className="
            h-11
            w-full
            rounded-xl
            border
            border-[#243047]
            bg-[#162033]
            px-4
            pl-14
            text-left
            text-sm
            font-medium
            text-[#F8FAFC]
            outline-none
            transition-all
            duration-200
            placeholder:text-slate-600
            focus:border-[#7C3AED]/60
            focus:bg-[#162033]
            focus:ring-2
            focus:ring-[#7C3AED]/20
          "
        />

        <span
          className="
            pointer-events-none
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-[11px]
            font-medium
            text-slate-500
          "
        >
          تومان
        </span>
      </div>

      <div
        className={`
          overflow-hidden
          transition-all
          duration-200
          ease-out
          ${
            formattedValue
              ? "mt-2 max-h-8 opacity-100"
              : "mt-0 max-h-0 opacity-0"
          }
        `}
      >
        <p
          dir="rtl"
          className="
            px-1
            text-[11px]
            font-medium
            text-slate-500
          "
        >
          {formattedValue} تومان
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   FILTER CONTENT
========================================================= */

function FilterContent({
  categories,
  categoriesLoading,
  sort,
  categoryId,
  minPrice,
  maxPrice,
  onSortChange,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
  onApplyPrice,
  onClearFilters,
}: FilterContentProps) {
  return (
    <div className="space-y-7">
      {/* SORT */}

      <div>
        <div className="mb-3 flex items-center gap-2">
          <span className="h-3 w-[3px] rounded-full bg-gradient-to-b from-[#7C3AED] to-[#22D3EE]" />

          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            مرتب‌سازی
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SORT_OPTIONS.map((option) => {
            const isActive = sort === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onSortChange(option.value)}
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
                      : "border-[#243047] bg-[#162033] text-slate-400 hover:border-[#7C3AED]/40 hover:bg-[#162033] hover:text-[#F8FAFC]"
                  }
                `}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* CATEGORY */}

      <div>
        <div className="mb-3 flex items-center gap-2">
          <span className="h-3 w-[3px] rounded-full bg-gradient-to-b from-[#7C3AED] to-[#22D3EE]" />

          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            دسته‌بندی
          </p>
        </div>

        {categoriesLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="
                  h-10
                  w-full
                  animate-pulse
                  rounded-xl
                  border
                  border-[#243047]
                  bg-[#162033]
                "
              />
            ))}
          </div>
        ) : (
          <div className="space-y-1.5">
            {/* ALL */}

            <button
              type="button"
              onClick={() => onCategoryChange(null)}
              className={`
                flex
                w-full
                items-center
                justify-between
                rounded-xl
                border
                px-3.5
                py-2.5
                text-right
                text-[11px]
                font-semibold
                transition-all
                duration-200
                ${
                  categoryId === null
                    ? "border-[#7C3AED]/50 bg-[#7C3AED]/10 text-[#F8FAFC]"
                    : "border-transparent bg-transparent text-slate-400 hover:border-[#243047] hover:bg-[#162033] hover:text-[#F8FAFC]"
                }
              `}
            >
              <span>همه دسته‌بندی‌ها</span>

              {categoryId === null && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
              )}
            </button>

            {/* CATEGORIES */}

            {categories.map((category) => {
              const isActive = categoryId === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  className={`
                    flex
                    w-full
                    items-center
                    justify-between
                    rounded-xl
                    border
                    px-3.5
                    py-2.5
                    text-right
                    text-[11px]
                    font-semibold
                    transition-all
                    duration-200
                    ${
                      isActive
                        ? "border-[#7C3AED]/50 bg-[#7C3AED]/10 text-[#F8FAFC]"
                        : "border-transparent bg-transparent text-slate-400 hover:border-[#243047] hover:bg-[#162033] hover:text-[#F8FAFC]"
                    }
                  `}
                >
                  <span>{category.name}</span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* PRICE */}

      <div>
        <div className="mb-3 flex items-center gap-2">
          <span className="h-3 w-[3px] rounded-full bg-gradient-to-b from-[#7C3AED] to-[#22D3EE]" />

          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            محدوده قیمت
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <PriceInput
            value={minPrice}
            onChange={onMinPriceChange}
            placeholder="1500000"
          />

          <PriceInput
            value={maxPrice}
            onChange={onMaxPriceChange}
            placeholder="10000000"
          />
        </div>

        <button
          type="button"
          onClick={onApplyPrice}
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

      {/* CLEAR */}

      <button
        type="button"
        onClick={onClearFilters}
        className="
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
  );
}

/* =========================================================
   FILTER PANEL
========================================================= */

function FilterPanel({
  mounted,
  active,
  categories,
  categoriesLoading,
  sort,
  categoryId,
  minPrice,
  maxPrice,
  onClose,
  onSortChange,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
  onApplyPrice,
  onClearFilters,
}: FilterPanelProps) {
  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      {/* OVERLAY */}

      <button
        type="button"
        aria-label="بستن فیلترها"
        onClick={onClose}
        className={`
          absolute
          inset-0
          bg-[#050914]/70
          backdrop-blur-sm
          transition-opacity
          duration-300
          ease-out
          ${active ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* ===================================================
          MOBILE BOTTOM SHEET
      =================================================== */}

      <div
        className={`
          absolute
          inset-x-0
          bottom-0
          max-h-[90vh]
          overflow-y-auto
          rounded-t-[2rem]
          border-t
          border-[#243047]
          bg-[#0F1726]
          p-5
          shadow-[0_-20px_60px_rgba(0,0,0,0.5)]
          transition-transform
          duration-300
          ease-[cubic-bezier(0.22,1,0.36,1)]
          md:hidden
          ${active ? "translate-y-0" : "translate-y-full"}
        `}
      >
        {/* HANDLE */}

        <div className="mx-auto mb-5 h-1 w-12 rounded-full bg-[#243047]" />

        {/* HEADER */}

        <div className="mb-6 flex items-center justify-between">
          <div>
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

            <h2 className="mt-1 text-base font-extrabold tracking-tight text-[#F8FAFC]">
              فیلتر بازی‌ها
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="
              flex
              h-9
              w-9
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
            <X size={16} />
          </button>
        </div>

        <FilterContent
          categories={categories}
          categoriesLoading={categoriesLoading}
          sort={sort}
          categoryId={categoryId}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onSortChange={onSortChange}
          onCategoryChange={onCategoryChange}
          onMinPriceChange={onMinPriceChange}
          onMaxPriceChange={onMaxPriceChange}
          onApplyPrice={onApplyPrice}
          onClearFilters={onClearFilters}
        />
      </div>

      {/* ===================================================
          DESKTOP RIGHT DRAWER
      =================================================== */}

      <div
        className={`
          absolute
          right-0
          top-0
          hidden
          h-full
          w-full
          max-w-md
          overflow-y-auto
          border-l
          border-[#243047]
          bg-[#0F1726]
          p-7
          shadow-[-20px_0_60px_rgba(0,0,0,0.5)]
          transition-transform
          duration-300
          ease-[cubic-bezier(0.22,1,0.36,1)]
          md:block
          ${active ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* HEADER */}

        <div className="mb-8 flex items-center justify-between">
          <div>
            <span
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-[#22D3EE]
              "
            >
              Filters
            </span>

            <h2 className="mt-1 text-lg font-extrabold tracking-tight text-[#F8FAFC]">
              فیلترهای بیشتر
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="
              flex
              h-9
              w-9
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
            <X size={16} />
          </button>
        </div>

        <FilterContent
          categories={categories}
          categoriesLoading={categoriesLoading}
          sort={sort}
          categoryId={categoryId}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onSortChange={onSortChange}
          onCategoryChange={onCategoryChange}
          onMinPriceChange={onMinPriceChange}
          onMaxPriceChange={onMaxPriceChange}
          onApplyPrice={onApplyPrice}
          onClearFilters={onClearFilters}
        />
      </div>
    </div>
  );
}

/* =========================================================
   PRODUCTS PAGE
========================================================= */

export default function ProductsPage() {
  /* =======================================================
     PRODUCTS
  ======================================================= */

  const [products, setProducts] = useState<Product[]>([]);

  const [categories, setCategories] = useState<Category[]>([]);

  /* =======================================================
     FILTERS
  ======================================================= */

  const [categoryId, setCategoryId] = useState<number | null>(null);

  const [sort, setSort] = useState("popular");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [appliedMinPrice, setAppliedMinPrice] = useState("");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState("");

  /* =======================================================
     FILTER PANEL
  ======================================================= */

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filterMounted, setFilterMounted] = useState(false);
  const [filterActive, setFilterActive] = useState(false);

  /* =======================================================
     PAGINATION
  ======================================================= */

  const [cursor, setCursor] = useState<number | null>(null);
  const [hasNextPage, setHasNextPage] = useState(true);

  /* =======================================================
     LOADING
  ======================================================= */

  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  /* =======================================================
     REFS
  ======================================================= */

  const observerRef = useRef<HTMLDivElement | null>(null);

  const loadingMoreRef = useRef(false);
  const requestedCursorRef = useRef<number | null>(null);

  /* =======================================================
     CATEGORIES
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    async function loadCategories() {
      try {
        setCategoriesLoading(true);

        const response = await fetch("/api/categories", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }

        const data: Category[] | CategoriesResponse =
          await response.json();

        if (cancelled) {
          return;
        }

        if (Array.isArray(data)) {
          setCategories(data);
        } else {
          setCategories(
            Array.isArray(data.categories) ? data.categories : []
          );
        }
      } catch (error) {
        console.error("Category fetch error:", error);

        if (!cancelled) {
          setCategories([]);
        }
      } finally {
        if (!cancelled) {
          setCategoriesLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  /* =======================================================
     FILTER PANEL ANIMATION
  ======================================================= */

  useEffect(() => {
    if (filtersOpen) {
      setFilterMounted(true);

      const frame = requestAnimationFrame(() => {
        setFilterActive(true);
      });

      return () => {
        cancelAnimationFrame(frame);
      };
    }

    setFilterActive(false);

    const timeout = window.setTimeout(() => {
      setFilterMounted(false);
    }, 300);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [filtersOpen]);

  /* =======================================================
     FILTER PANEL ACTIONS
  ======================================================= */

  function openFilters() {
    setFiltersOpen(true);
  }

  function closeFilters() {
    setFilterActive(false);
    setFiltersOpen(false);
  }

  /* =======================================================
     FETCH PRODUCTS
  ======================================================= */

  const fetchProducts = useCallback(
    async (nextCursor: number | null = null, replace = false) => {
      if (!replace) {
        if (loadingMoreRef.current) {
          return;
        }

        if (requestedCursorRef.current === nextCursor) {
          return;
        }

        loadingMoreRef.current = true;
        requestedCursorRef.current = nextCursor;

        setLoadingMore(true);
      } else {
        requestedCursorRef.current = null;

        setInitialLoading(true);
      }

      try {
        const params = new URLSearchParams();

        params.set("limit", String(LIMIT));
        params.set("sort", sort);

        if (categoryId !== null) {
          params.set("categoryId", String(categoryId));
        }

        if (appliedMinPrice) {
          params.set("minPrice", appliedMinPrice);
        }

        if (appliedMaxPrice) {
          params.set("maxPrice", appliedMaxPrice);
        }

        if (nextCursor !== null) {
          params.set("cursor", String(nextCursor));
        }

        const response = await fetch(
          `/api/products?${params.toString()}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const text = await response.text();

        let data: ProductResponse | { error?: string };

        try {
          data = text ? JSON.parse(text) : {};
        } catch {
          throw new Error("پاسخ سرور JSON معتبر نیست.");
        }

        if (!response.ok) {
          throw new Error(
            "error" in data && data.error
              ? data.error
              : "دریافت محصولات ناموفق بود."
          );
        }

        const result = data as ProductResponse;

        const incomingProducts = Array.isArray(result.products)
          ? result.products
          : [];

        setProducts((current) => {
          if (replace) {
            const unique = new Map<number, Product>();

            for (const product of incomingProducts) {
              unique.set(product.id, product);
            }

            return Array.from(unique.values());
          }

          const existingIds = new Set(
            current.map((product) => product.id)
          );

          const uniqueIncoming = incomingProducts.filter((product) => {
            if (existingIds.has(product.id)) {
              return false;
            }

            existingIds.add(product.id);
            return true;
          });

          return [...current, ...uniqueIncoming];
        });

        setCursor(result.nextCursor ?? null);
        setHasNextPage(Boolean(result.hasNextPage));
      } catch (error) {
        console.error("Product fetch error:", error);

        if (replace) {
          setProducts([]);
        }

        setHasNextPage(false);
      } finally {
        if (replace) {
          setInitialLoading(false);
        } else {
          loadingMoreRef.current = false;
          requestedCursorRef.current = null;
          setLoadingMore(false);
        }
      }
    },
    [categoryId, sort, appliedMinPrice, appliedMaxPrice]
  );

  /* =======================================================
     RESET PAGINATION WHEN FILTERS CHANGE
  ======================================================= */

  useEffect(() => {
    setCursor(null);
    setHasNextPage(true);

    loadingMoreRef.current = false;
    requestedCursorRef.current = null;

    fetchProducts(null, true);
  }, [
    categoryId,
    sort,
    appliedMinPrice,
    appliedMaxPrice,
    fetchProducts,
  ]);

  /* =======================================================
     INFINITE SCROLL
  ======================================================= */

  useEffect(() => {
    const element = observerRef.current;

    if (!element) {
      return;
    }

    if (!hasNextPage) {
      return;
    }

    if (initialLoading) {
      return;
    }

    if (cursor === null) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];

        if (!firstEntry?.isIntersecting) {
          return;
        }

        if (loadingMoreRef.current) {
          return;
        }

        fetchProducts(cursor, false);
      },
      {
        rootMargin: "500px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [cursor, hasNextPage, initialLoading, fetchProducts]);

  /* =======================================================
     FILTER ACTIONS
  ======================================================= */

  function applyPrice() {
    const nextMinPrice = onlyEnglishDigits(minPrice);
    const nextMaxPrice = onlyEnglishDigits(maxPrice);

    setAppliedMinPrice(nextMinPrice);
    setAppliedMaxPrice(nextMaxPrice);

    closeFilters();
  }

  function clearFilters() {
    setCategoryId(null);
    setSort("popular");

    setMinPrice("");
    setMaxPrice("");

    setAppliedMinPrice("");
    setAppliedMaxPrice("");

    closeFilters();
  }

  function selectCategory(id: number | null) {
    setCategoryId(id);
  }

  function selectSort(value: string) {
    setSort(value);
  }

  const selectedSort =
    SORT_OPTIONS.find((item) => item.value === sort)?.label ??
    "محبوب‌ترین";

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <main
      dir="rtl"
      className="relative min-h-screen bg-[#080D18]"
    >
      {/* AMBIENT GLOW */}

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

      {/* ===================================================
          HEADER
      =================================================== */}

      <section
        className="
          relative
          mx-auto
          max-w-7xl
          px-5
          pb-6
          pt-10
          sm:px-6
          lg:px-8
        "
      >
        <div className="max-w-2xl">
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
              Store
            </span>
          </div>

          <h1
            className="
              mt-3
              text-2xl
              font-extrabold
              tracking-tight
              text-[#F8FAFC]
              sm:text-3xl
              lg:text-4xl
            "
          >
            همه بازی‌ها و محصولات دیجیتال
          </h1>

          <p
            className="
              mt-3
              text-xs
              leading-6
              text-slate-400
              sm:text-sm
            "
          >
            جدیدترین بازی‌ها، اکانت‌ها، گیفت‌کارت‌ها و
            محصولات دیجیتال را با بهترین قیمت تهیه کنید.
          </p>
        </div>
      </section>

      {/* ===================================================
          MOBILE FILTER BUTTON
      =================================================== */}

      <section
        className="
          relative
          mx-auto
          max-w-7xl
          px-5
          sm:px-6
          md:hidden
          lg:px-8
        "
      >
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={openFilters}
            className="
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-[#7C3AED]/40
              bg-[#7C3AED]/10
              px-4
              py-2.5
              text-[11px]
              font-bold
              text-[#F8FAFC]
              transition-all
              duration-200
              hover:border-[#7C3AED]/70
              hover:bg-[#7C3AED]/20
              active:scale-[0.97]
            "
          >
            <SlidersHorizontal size={14} />
            فیلترها
          </button>

          <span
            className="
              text-[11px]
              font-medium
              text-slate-500
            "
          >
            {selectedSort}
          </span>
        </div>
      </section>

      {/* ===================================================
          PRODUCTS SECTION
      =================================================== */}

      <section
        className="
          relative
          mx-auto
          max-w-7xl
          px-5
          pb-20
          pt-6
          sm:px-6
          lg:px-8
        "
      >
        <div className="flex items-start gap-6">
          {/* =================================================
              DESKTOP SIDEBAR
          ================================================= */}

          <aside className="hidden w-64 shrink-0 md:block">
            <div
              className="
                sticky
                top-6
                rounded-2xl
                border
                border-[#243047]
                bg-[#0F1726]
                p-5
              "
            >
              <div className="mb-6 flex items-center gap-2">
                <SlidersHorizontal
                  size={15}
                  className="text-[#22D3EE]"
                />

                <h2 className="text-sm font-extrabold tracking-tight text-[#F8FAFC]">
                  فیلتر بازی‌ها
                </h2>
              </div>

              <FilterContent
                categories={categories}
                categoriesLoading={categoriesLoading}
                sort={sort}
                categoryId={categoryId}
                minPrice={minPrice}
                maxPrice={maxPrice}
                onSortChange={selectSort}
                onCategoryChange={selectCategory}
                onMinPriceChange={setMinPrice}
                onMaxPriceChange={setMaxPrice}
                onApplyPrice={applyPrice}
                onClearFilters={clearFilters}
              />
            </div>
          </aside>

          {/* =================================================
              PRODUCT AREA
          ================================================= */}

          <div className="min-w-0 flex-1">
            {/* DESKTOP TOP BAR */}

            <div
              className="
                mb-5
                hidden
                items-center
                justify-between
                border-b
                border-[#243047]
                pb-4
                md:flex
              "
            >
              <p className="text-[11px] font-semibold text-slate-400">
                {products.length > 0
                  ? `${products.length} محصول نمایش داده شده`
                  : "محصولات"}
              </p>

              <button
                type="button"
                onClick={openFilters}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-[#243047]
                  bg-[#162033]
                  px-3.5
                  py-2
                  text-[11px]
                  font-semibold
                  text-slate-300
                  transition-all
                  duration-200
                  hover:border-[#7C3AED]/50
                  hover:text-[#F8FAFC]
                  active:scale-[0.98]
                "
              >
                <SlidersHorizontal size={13} />
                فیلترهای بیشتر
              </button>
            </div>

            {/* =================================================
                INITIAL LOADING
            ================================================= */}

            {initialLoading ? (
              <div
                className="
                  grid
                  grid-cols-2
                  gap-3
                  sm:grid-cols-3
                  sm:gap-4
                "
              >
                {Array.from({ length: 8 }).map((_, index) => (
                  <ProductSkeleton
                    key={`initial-skeleton-${index}`}
                  />
                ))}
              </div>
            ) : products.length === 0 ? (
              /* =================================================
                 EMPTY STATE
              ================================================= */

              <div
                className="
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
                  <Gamepad2 size={22} />
                </div>

                <h2 className="mt-5 text-base font-extrabold tracking-tight text-[#F8FAFC]">
                  بازی موردنظرت پیدا نشد
                </h2>

                <p className="mt-2 text-[11px] leading-6 text-slate-400">
                  فیلترها را تغییر بده یا محدوده قیمت را
                  بازتر کن تا نتایج بیشتری ببینی.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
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
                  حذف فیلترها
                </button>
              </div>
            ) : (
              <>
                {/* =================================================
                    PRODUCTS GRID
                ================================================= */}

                <div
                  className="
                    grid
                    grid-cols-2
                    gap-3
                    sm:grid-cols-3
                    sm:gap-4
                  "
                >
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>

                {/* =================================================
                    INFINITE SCROLL SENTINEL
                ================================================= */}

                {hasNextPage && (
                  <div
                    ref={observerRef}
                    className="
                      mt-6
                      grid
                      grid-cols-2
                      gap-3
                      sm:grid-cols-3
                      sm:gap-4
                    "
                  >
                    {loadingMore &&
                      Array.from({ length: 3 }).map((_, index) => (
                        <ProductSkeleton
                          key={`loading-skeleton-${index}`}
                        />
                      ))}
                  </div>
                )}

                {/* =================================================
                    END OF PRODUCTS
                ================================================= */}

                {!hasNextPage && (
                  <div className="mt-12 flex items-center justify-center gap-3">
                    <span className="h-px w-8 bg-[#243047]" />
                    <p className="text-[11px] font-medium text-slate-500">
                      همه بازی‌های موجود نمایش داده شدند
                    </p>
                    <span className="h-px w-8 bg-[#243047]" />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================
          FILTER PANEL
      =================================================== */}

      <FilterPanel
        mounted={filterMounted}
        active={filterActive}
        categories={categories}
        categoriesLoading={categoriesLoading}
        sort={sort}
        categoryId={categoryId}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onClose={closeFilters}
        onSortChange={selectSort}
        onCategoryChange={selectCategory}
        onMinPriceChange={setMinPrice}
        onMaxPriceChange={setMaxPrice}
        onApplyPrice={applyPrice}
        onClearFilters={clearFilters}
      />
    </main>
  );
}