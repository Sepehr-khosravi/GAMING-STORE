"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
} from "lucide-react";

type CartProduct = {
  id: number;
  count: number;
};

type CartItem = {
  id: number;
  productId: number;
  variantId: number | null;
  quantity: number;
  product?: CartProduct;
};

type CartResponse = {
  cart: {
    id: number;
    items: CartItem[];
  };
};

type Props = {
  productId: number;
  productCount: number;
  variantId?: number | null;
  requiresVariant?: boolean;
};

export default function AddToCart({
  productId,
  productCount,
  variantId = null,
  requiresVariant = false,
}: Props) {
  const [itemId, setItemId] = useState<number | null>(null);

  const [quantity, setQuantity] = useState(0);

  const [loading, setLoading] = useState(true);

  const [updating, setUpdating] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const hasSelectedVariant = !requiresVariant || variantId !== null;

  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/cart", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (response.status === 401) {
        setItemId(null);
        setQuantity(0);
        return;
      }

      const data: CartResponse = await response.json();

      if (!response.ok) {
        throw new Error("Failed to fetch cart");
      }

      const existingItem = data.cart.items.find(
        (item) =>
          item.productId === productId &&
          (item.variantId ?? null) === (variantId ?? null)
      );

      if (existingItem) {
        setItemId(existingItem.id);
        setQuantity(Number(existingItem.quantity));
      } else {
        setItemId(null);
        setQuantity(0);
      }
    } catch (error) {
      console.error("Product cart check error:", error);

      setError("وضعیت سبد خرید دریافت نشد.");
    } finally {
      setLoading(false);
    }
  }, [productId, variantId]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async () => {
    if (requiresVariant && variantId === null) {
      setError("ابتدا رنگ محصول را انتخاب کنید.");
      return;
    }

    if (productCount <= 0) {
      setError("این محصول در حال حاضر موجود نیست.");
      return;
    }

    try {
      setUpdating(true);
      setError(null);

      const response = await fetch("/api/cart", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          variantId,
          quantity: 1,
        }),
      });

      if (response.status === 401) {
        window.location.href = `/login?redirect=${encodeURIComponent(
          window.location.pathname
        )}`;

        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to add product");
      }

      setItemId(data.item.id);
      setQuantity(Number(data.item.quantity));
    } catch (error) {
      console.error("Add to cart error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "افزودن به سبد خرید انجام نشد."
      );
    } finally {
      setUpdating(false);
    }
  };

  const updateQuantity = async (nextQuantity: number) => {
    if (!itemId) return;

    if (nextQuantity <= 0) {
      await removeFromCart();
      return;
    }

    if (nextQuantity > productCount) {
      return;
    }

    try {
      setUpdating(true);
      setError(null);

      const response = await fetch(`/api/cart/${itemId}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity: nextQuantity,
        }),
      });

      if (response.status === 401) {
        window.location.href = `/login?redirect=${encodeURIComponent(
          window.location.pathname
        )}`;

        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update cart");
      }

      setQuantity(Number(data.item.quantity));
    } catch (error) {
      console.error("Update cart error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "تغییر تعداد انجام نشد."
      );
    } finally {
      setUpdating(false);
    }
  };

  const removeFromCart = async () => {
    if (!itemId) return;

    try {
      setUpdating(true);
      setError(null);

      const response = await fetch(`/api/cart/${itemId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (response.status === 401) {
        window.location.href = `/login?redirect=${encodeURIComponent(
          window.location.pathname
        )}`;

        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to remove item");
      }

      setItemId(null);
      setQuantity(0);
    } catch (error) {
      console.error("Remove cart item error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "حذف از سبد خرید انجام نشد."
      );
    } finally {
      setUpdating(false);
    }
  };

  /*
   * A variant is required but hasn't been selected yet.
   */
  if (requiresVariant && variantId === null) {
    return (
      <div className="space-y-2.5 sm:space-y-3">
        <div
          className="
            flex
            h-12
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-[#F59E0B]/25
            bg-[#F59E0B]/10
            px-3
            text-[12px]
            font-bold
            text-[#F59E0B]
            sm:h-14
            sm:rounded-2xl
            sm:text-sm
          "
        >
          <AlertCircle size={14} className="shrink-0" />

          <span className="truncate">
            ابتدا رنگ محصول را انتخاب کنید.
          </span>
        </div>

        {error && (
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#EF4444]">
            <AlertCircle size={12} className="shrink-0" />
            {error}
          </p>
        )}
      </div>
    );
  }

  /*
   * Selected variant/product is out of stock.
   */
  if (hasSelectedVariant && productCount <= 0) {
    return (
      <div
        className="
          flex
          h-12
          w-full
          items-center
          justify-center
          gap-2
          rounded-xl
          border
          border-[#EF4444]/25
          bg-[#EF4444]/10
          px-4
          text-center
          text-[12px]
          font-bold
          text-[#EF4444]
          sm:h-14
          sm:rounded-2xl
          sm:px-5
          sm:text-sm
        "
      >
        <AlertCircle size={14} className="shrink-0" />

        <span className="truncate">
          این محصول در حال حاضر موجود نیست.
        </span>
      </div>
    );
  }

  /*
   * Initial loading.
   */
  if (loading) {
    return (
      <div
        className="
          h-12
          w-full
          animate-pulse
          rounded-xl
          border
          border-[#243047]
          bg-[#162033]
          sm:h-14
          sm:rounded-2xl
        "
      />
    );
  }

  /*
   * Product/variant is already in cart.
   */
  if (itemId !== null && quantity > 0) {
    return (
      <div className="space-y-2.5 sm:space-y-3">
        {/* ============ Counter ============ */}
        <div
          className="
            flex
            h-12
            w-full
            items-center
            justify-between
            overflow-hidden
            rounded-xl
            border
            border-[#7C3AED]/40
            bg-[#0F1726]
            shadow-[0_0_25px_rgba(124,58,237,0.12)]
            sm:h-14
            sm:rounded-2xl
          "
        >
          <button
            type="button"
            disabled={updating}
            onClick={() => updateQuantity(quantity - 1)}
            aria-label="کاهش تعداد"
            className="
              flex
              h-full
              w-11
              shrink-0
              items-center
              justify-center
              text-slate-300
              transition-all
              duration-200
              hover:bg-[#7C3AED]/10
              hover:text-[#F8FAFC]
              active:scale-95
              disabled:opacity-40
              sm:w-14
            "
          >
            <Minus size={15} className="sm:hidden" />
            <Minus size={17} className="hidden sm:block" />
          </button>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 px-1 sm:gap-2 sm:px-2">
            <Check
              size={13}
              className="shrink-0 text-[#22D3EE] sm:hidden"
            />
            <Check
              size={15}
              className="hidden shrink-0 text-[#22D3EE] sm:block"
            />

            <span className="text-[13px] font-extrabold tracking-tight text-[#F8FAFC] sm:text-sm">
              {new Intl.NumberFormat("fa-IR").format(quantity)}
            </span>

            <span className="truncate text-[10px] text-slate-400 sm:text-[11px]">
              عدد در سبد
            </span>
          </div>

          <button
            type="button"
            disabled={updating || quantity >= productCount}
            onClick={() => updateQuantity(quantity + 1)}
            aria-label="افزایش تعداد"
            className="
              flex
              h-full
              w-11
              shrink-0
              items-center
              justify-center
              text-slate-300
              transition-all
              duration-200
              hover:bg-[#7C3AED]/10
              hover:text-[#F8FAFC]
              active:scale-95
              disabled:opacity-40
              sm:w-14
            "
          >
            <Plus size={15} className="sm:hidden" />
            <Plus size={17} className="hidden sm:block" />
          </button>
        </div>

        {/* ============ Actions ============ */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={updating}
            onClick={removeFromCart}
            className="
              flex
              items-center
              gap-1
              text-[10px]
              font-bold
              text-slate-500
              transition-colors
              duration-200
              hover:text-[#EF4444]
              active:scale-95
              disabled:opacity-40
              sm:gap-1.5
              sm:text-[11px]
            "
          >
            <Trash2 size={11} className="shrink-0 sm:hidden" />
            <Trash2 size={12} className="hidden shrink-0 sm:block" />
            <span className="truncate">حذف</span>
          </button>

          <a
            href="/cart"
            className="
              flex
              items-center
              gap-1
              text-[10px]
              font-bold
              text-[#22D3EE]
              transition-colors
              duration-200
              hover:text-[#F8FAFC]
              active:scale-95
              sm:text-[11px]
            "
          >
            <span className="truncate">مشاهده سبد</span>
            <span aria-hidden>←</span>
          </a>
        </div>

        {error && (
          <p className="flex items-start gap-1.5 text-[10px] font-medium text-[#EF4444] sm:text-[11px]">
            <AlertCircle size={12} className="mt-0.5 shrink-0" />
            <span className="truncate">{error}</span>
          </p>
        )}
      </div>
    );
  }

  /*
   * Product/variant isn't in cart.
   */
  return (
    <div className="space-y-2.5 sm:space-y-3">
      <button
        type="button"
        disabled={updating}
        onClick={addToCart}
        className="
          group
          flex
          h-12
          w-full
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-gradient-to-r
          from-[#7C3AED]
          to-[#8B5CF6]
          px-3
          text-[12px]
          font-extrabold
          tracking-tight
          text-[#F8FAFC]
          transition-all
          duration-300
          hover:-translate-y-0.5
          hover:shadow-[0_18px_45px_rgba(0,0,0,0.28),0_0_25px_rgba(124,58,237,0.35)]
          active:scale-[0.99]
          disabled:cursor-not-allowed
          disabled:opacity-60
          disabled:hover:translate-y-0
          disabled:hover:shadow-none
          sm:h-14
          sm:gap-3
          sm:rounded-2xl
          sm:px-4
          sm:text-sm
        "
      >
        {updating ? (
          <>
            <span
              className="
                h-4
                w-4
                shrink-0
                animate-spin
                rounded-full
                border-2
                border-[#F8FAFC]/25
                border-t-[#F8FAFC]
                sm:h-5
                sm:w-5
              "
            />
            <span className="truncate">در حال افزودن...</span>
          </>
        ) : (
          <>
            <ShoppingCart
              size={15}
              className="
                shrink-0
                transition-transform
                duration-300
                group-hover:-translate-x-1
                sm:hidden
              "
            />
            <ShoppingCart
              size={18}
              className="
                hidden
                shrink-0
                transition-transform
                duration-300
                group-hover:-translate-x-1
                sm:block
              "
            />

            <span className="truncate sm:hidden">
              افزودن به سبد
            </span>
            <span className="hidden truncate sm:inline">
              افزودن به سبد خرید
            </span>
          </>
        )}
      </button>

      {error && (
        <p className="flex items-start gap-1.5 text-[10px] font-medium text-[#EF4444] sm:text-[11px]">
          <AlertCircle size={12} className="mt-0.5 shrink-0" />
          <span className="truncate">{error}</span>
        </p>
      )}
    </div>
  );
}