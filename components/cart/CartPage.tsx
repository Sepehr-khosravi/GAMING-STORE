"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  Gamepad2,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import CartSkeleton from "@/components/cart/CartSkeleton";

type ProductVariant = {
  id: number;
  productId: number;
  color: string | null;
  count: number;
  isActive: boolean;
};

type Product = {
  id: number;
  title: string;
  slug: string;
  price: number | string;
  offer?: number | string | null;
  images: string[];
  count: number;
  isActive: boolean;
};

type CartItemType = {
  id: number;
  quantity: number;
  productId: number;
  variantId: number | null;
  product: Product;
  variant: ProductVariant | null;
};

type Cart = {
  id: number;
  items: CartItemType[];
  totalItems: number;
  nextCursor: number | null;
  hasMore: boolean;
};

type CartResponse = {
  cart: Cart;
};

const PAGE_SIZE = 20;

export default function CartPage() {
  const [items, setItems] = useState<CartItemType[]>([]);

  const [totalItems, setTotalItems] = useState(0);

  const [nextCursor, setNextCursor] = useState<number | null>(null);

  const [hasMore, setHasMore] = useState(true);

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const loadingMoreRef = useRef(false);

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const fetchCart = useCallback(
    async (cursor?: number) => {
      if (cursor !== undefined) {
        if (loadingMoreRef.current || !hasMore) {
          return;
        }

        loadingMoreRef.current = true;
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      try {
        setError(null);

        const params = new URLSearchParams();

        params.set("limit", String(PAGE_SIZE));

        if (cursor !== undefined) {
          params.set("cursor", String(cursor));
        }

        const response = await fetch(
          `/api/cart?${params.toString()}`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }
        );

        if (response.status === 401) {
          window.location.href = "/login";

          return;
        }

        if (!response.ok) {
          const data = await response.json().catch(() => null);

          throw new Error(
            data?.error || "دریافت سبد خرید با مشکل مواجه شد"
          );
        }

        const data: CartResponse = await response.json();

        const cart = data.cart;

        setTotalItems(cart.totalItems);
        setNextCursor(cart.nextCursor);
        setHasMore(cart.hasMore);

        if (cursor === undefined) {
          setItems(cart.items);
        } else {
          setItems((previous) => {
            const existingIds = new Set(
              previous.map((item) => item.id)
            );

            const newItems = cart.items.filter(
              (item) => !existingIds.has(item.id)
            );

            return [...previous, ...newItems];
          });
        }
      } catch (error) {
        console.error("Failed to load cart:", error);

        setError(
          error instanceof Error
            ? error.message
            : "دریافت سبد خرید با مشکل مواجه شد"
        );
      } finally {
        if (cursor !== undefined) {
          loadingMoreRef.current = false;

          setLoadingMore(false);
        } else {
          setLoading(false);
        }
      }
    },
    [hasMore]
  );

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  useEffect(() => {
    const element = loadMoreRef.current;

    if (!element || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (
          entry.isIntersecting &&
          nextCursor !== null &&
          !loadingMoreRef.current
        ) {
          fetchCart(nextCursor);
        }
      },
      {
        rootMargin: "400px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [fetchCart, nextCursor, hasMore]);

  const handleRemove = async (itemId: number) => {
    const previousItems = items;

    setItems((current) =>
      current.filter((item) => item.id !== itemId)
    );

    setTotalItems((current) => Math.max(current - 1, 0));

    try {
      const response = await fetch(`/api/cart/${itemId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (response.status === 401) {
        window.location.href = "/login";

        return;
      }

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
          data?.error || "حذف محصول با مشکل مواجه شد"
        );
      }
    } catch (error) {
      console.error("Failed to remove cart item:", error);

      setItems(previousItems);

      setTotalItems(previousItems.length);

      setError(
        error instanceof Error
          ? error.message
          : "حذف محصول با مشکل مواجه شد"
      );
    }
  };

  const handleQuantityChange = async (
    itemId: number,
    quantity: number
  ) => {
    const previousItems = items;

    setItems((current) =>
      current.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity,
            }
          : item
      )
    );

    try {
      const response = await fetch(`/api/cart/${itemId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ quantity }),
      });

      if (response.status === 401) {
        window.location.href = "/login";

        return;
      }

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
          data?.error || "تعداد محصول به‌روزرسانی نشد"
        );
      }
    } catch (error) {
      console.error("Failed to update quantity:", error);

      setItems(previousItems);

      setError(
        error instanceof Error
          ? error.message
          : "تعداد محصول به‌روزرسانی نشد"
      );
    }
  };

  const handleClearCart = async () => {
    const confirmed = window.confirm(
      "آیا مطمئن هستید که می‌خواهید سبد خرید را خالی کنید؟"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch("/api/cart", {
        method: "DELETE",
        credentials: "include",
      });

      if (response.status === 401) {
        window.location.href = "/login";

        return;
      }

      if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
          data?.error || "خالی کردن سبد خرید با مشکل مواجه شد"
        );
      }

      setItems([]);
      setTotalItems(0);
      setNextCursor(null);
      setHasMore(false);
    } catch (error) {
      console.error("Failed to clear cart:", error);

      setError(
        error instanceof Error
          ? error.message
          : "خالی کردن سبد خرید با مشکل مواجه شد"
      );
    }
  };

  if (loading) {
    return (
      <main className="relative min-h-screen bg-[#080D18]">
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

        <div className="relative mx-auto max-w-7xl px-4 py-10">
          <div className="space-y-4">
            <CartSkeleton />
            <CartSkeleton />
            <CartSkeleton />
          </div>
        </div>
      </main>
    );
  }

  if (error && items.length === 0) {
    return (
      <main className="relative min-h-screen bg-[#080D18]">
        <div className="relative mx-auto max-w-7xl px-4 py-10">
          <div
            className="
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-[#EF4444]/25
              bg-[#EF4444]/10
              p-4
              text-sm
              text-[#EF4444]
            "
          >
            {error}
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="relative min-h-screen bg-[#080D18]">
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

        <div className="relative mx-auto max-w-7xl px-4 py-16">
          <div
            className="
              flex
              flex-col
              items-center
              justify-center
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
                mb-5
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
              <Gamepad2 size={32} />
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-2xl">
              سبد خرید شما خالی است
            </h1>

            <p className="mt-2 max-w-md text-xs leading-6 text-slate-400 sm:text-sm">
              بازی‌ها، اکانت‌ها و محصولات دیجیتال موردنظرت را به سبد
              اضافه کن تا اینجا نمایش داده شوند.
            </p>

            <Link
              href="/products"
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
              ادامه خرید
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-[#080D18]">
      {/* Ambient glow */}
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

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/products"
              className="
                mb-3
                inline-flex
                items-center
                gap-2
                text-[11px]
                font-bold
                text-slate-500
                transition-colors
                duration-200
                hover:text-[#22D3EE]
              "
            >
              <ArrowLeft size={14} />
              ادامه خرید
            </Link>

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
                Cart
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-3xl">
              سبد خرید
            </h1>

            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              {new Intl.NumberFormat("fa-IR").format(totalItems)}{" "}
              محصول در سبد خرید شما
            </p>
          </div>

          <button
            type="button"
            onClick={handleClearCart}
            className="
              inline-flex
              items-center
              gap-2
              self-start
              rounded-xl
              border
              border-[#EF4444]/25
              bg-[#EF4444]/10
              px-4
              py-2.5
              text-[11px]
              font-bold
              text-[#EF4444]
              transition-all
              duration-200
              hover:border-[#EF4444]/50
              hover:bg-[#EF4444]/15
              active:scale-[0.98]
              sm:self-auto
            "
          >
            <Trash2 size={14} />
            خالی کردن سبد
          </button>
        </div>

        {error && (
          <div
            className="
              mb-6
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-[#EF4444]/25
              bg-[#EF4444]/10
              p-4
              text-xs
              font-medium
              text-[#EF4444]
            "
          >
            {error}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <section>
            <div className="space-y-4">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={handleRemove}
                  onUpdateQuantity={handleQuantityChange}
                />
              ))}
            </div>

            <div
              ref={loadMoreRef}
              className="flex min-h-20 items-center justify-center"
            >
              {loadingMore && (
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <div
                    className="
                      h-5
                      w-5
                      animate-spin
                      rounded-full
                      border-2
                      border-[#243047]
                      border-t-[#22D3EE]
                    "
                  />
                  در حال بارگذاری محصولات بیشتر...
                </div>
              )}

              {!loadingMore && !hasMore && items.length > 0 && (
                <div className="flex items-center gap-3 py-6">
                  <span className="h-px w-8 bg-[#243047]" />
                  <p className="text-[11px] font-medium text-slate-500">
                    همه محصولات سبد خرید نمایش داده شدند
                  </p>
                  <span className="h-px w-8 bg-[#243047]" />
                </div>
              )}
            </div>
          </section>

          <aside>
            <CartSummary items={items} />
          </aside>
        </div>
      </div>
    </main>
  );
}