"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  Package,
  RefreshCcw,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";

import CartSection from "./CartSection";
import OrderSkeleton from "./OrderSkeleton";

type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

type Product = {
  id: number;
  title: string;
  images: string[];
};

type OrderVariant = {
  id: number;
  color: string | null;
};

type OrderItem = {
  id: number;
  orderId: number;
  productId: number;
  variantId: number | null;

  productTitle: string;
  productPrice: string;
  productOffer: string;

  quantity: number;
  totalPrice: string;

  createdAt: string;

  product: Product | null;
  variant: OrderVariant | null;
};

type Order = {
  id: number;
  userId: number;

  firstName: string;
  lastName: string;
  phone: string;
  address: string;

  totalPrice: string;

  status: OrderStatus;
  paymentStatus: PaymentStatus;

  createdAt: string;
  updatedAt: string;

  items: OrderItem[];
};

type OrdersResponse = {
  orders: Order[];
  nextCursor: number | null;
  hasMore: boolean;
};

const LIMIT = 10;

function formatPrice(value: number | string) {
  return new Intl.NumberFormat("fa-IR").format(Number(value));
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

function formatTime(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

function getOrderStatus(status: OrderStatus) {
  switch (status) {
    case "PENDING":
      return {
        label: "در انتظار بررسی",
        icon: Clock3,
        className:
          "border-[#F59E0B]/25 bg-[#F59E0B]/10 text-[#F59E0B]",
      };

    case "PROCESSING":
      return {
        label: "در حال پردازش",
        icon: Package,
        className:
          "border-[#22D3EE]/25 bg-[#22D3EE]/10 text-[#22D3EE]",
      };

    case "SHIPPED":
      return {
        label: "ارسال شده",
        icon: Truck,
        className:
          "border-[#7C3AED]/25 bg-[#7C3AED]/10 text-[#7C3AED]",
      };

    case "DELIVERED":
      return {
        label: "تحویل داده شده",
        icon: CheckCircle2,
        className:
          "border-[#22C55E]/25 bg-[#22C55E]/10 text-[#22C55E]",
      };

    case "CANCELLED":
      return {
        label: "لغو شده",
        icon: XCircle,
        className:
          "border-[#EF4444]/25 bg-[#EF4444]/10 text-[#EF4444]",
      };

    case "REFUNDED":
      return {
        label: "بازپرداخت شده",
        icon: RefreshCcw,
        className:
          "border-[#7C3AED]/25 bg-[#7C3AED]/10 text-[#7C3AED]",
      };

    default:
      return {
        label: "نامشخص",
        icon: Clock3,
        className:
          "border-[#243047] bg-[#162033] text-slate-400",
      };
  }
}

function getPaymentStatus(status: PaymentStatus) {
  switch (status) {
    case "PAID":
      return {
        label: "پرداخت موفق",
        className: "text-[#22C55E]",
      };

    case "PENDING":
      return {
        label: "در انتظار پرداخت",
        className: "text-[#F59E0B]",
      };

    case "FAILED":
      return {
        label: "پرداخت ناموفق",
        className: "text-[#EF4444]",
      };

    case "REFUNDED":
      return {
        label: "وجه بازگردانده شد",
        className: "text-slate-400",
      };

    default:
      return {
        label: "نامشخص",
        className: "text-slate-400",
      };
  }
}

function CartComponent() {
  return (
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-2xl
                border
                border-[#7C3AED]/30
                bg-[#7C3AED]/10
                text-[#7C3AED]
              "
            >
              <ShoppingBag size={17} />
            </div>

            <div>
              <h2 className="text-base font-extrabold tracking-tight text-[#F8FAFC]">
                سبد خرید
              </h2>

              <p className="mt-1 text-[11px] text-slate-400">
                محصولاتی که هنوز خرید آن‌ها نهایی نشده است.
              </p>
            </div>
          </div>
        </div>

        <Link
          href="/cart"
          className="
            hidden
            items-center
            gap-2
            rounded-xl
            border
            border-[#243047]
            bg-[#162033]
            px-3
            py-2
            text-[11px]
            font-bold
            text-slate-300
            transition-all
            duration-200
            hover:border-[#7C3AED]/50
            hover:text-[#F8FAFC]
            sm:flex
          "
        >
          مشاهده سبد خرید
          <ArrowLeft size={13} />
        </Link>
      </div>

      <CartSection />
    </section>
  );
}

function PageHeader({ totalOrders }: { totalOrders: number }) {
  return (
    <header className="mb-10">
      <Link
        href="/dashboard"
        className="
          group
          inline-flex
          items-center
          gap-2
          text-[11px]
          font-bold
          text-slate-500
          transition-colors
          duration-200
          hover:text-[#F8FAFC]
        "
      >
        <ArrowRight
          size={13}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />

        داشبورد
      </Link>

      <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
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
                tracking-[0.28em]
                text-[#22D3EE]
              "
            >
              My Orders
            </span>
          </div>

          <h1
            className="
              mt-3
              text-3xl
              font-extrabold
              tracking-tight
              text-[#F8FAFC]
              sm:text-4xl
            "
          >
            سفارش‌های من
          </h1>

          <p className="mt-3 max-w-xl text-xs leading-7 text-slate-400 sm:text-sm">
            سفارش‌های ثبت‌شده، وضعیت پرداخت و وضعیت تحویل
            بازی‌ها و محصولات دیجیتال خود را مشاهده کنید.
          </p>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
            px-4
            py-3
          "
        >
          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              border
              border-[#7C3AED]/30
              bg-[#7C3AED]/10
              text-[#7C3AED]
            "
          >
            <Package size={16} />
          </div>

          <div>
            <p className="text-[10px] font-medium text-slate-500">
              مجموع سفارش‌ها
            </p>

            <p className="mt-0.5 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
              {totalOrders.toLocaleString("fa-IR")} سفارش
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

function OrderSummary({ orders }: { orders: Order[] }) {
  const summary = useMemo(() => {
    return {
      total: orders.length,

      active: orders.filter(
        (order) =>
          order.status === "PENDING" ||
          order.status === "PROCESSING" ||
          order.status === "SHIPPED"
      ).length,

      delivered: orders.filter(
        (order) => order.status === "DELIVERED"
      ).length,

      paid: orders.filter(
        (order) => order.paymentStatus === "PAID"
      ).length,
    };
  }, [orders]);

  const cards = [
    {
      title: "همه سفارش‌ها",
      value: summary.total,
      icon: ShoppingBag,
      accent: "purple",
    },
    {
      title: "سفارش‌های فعال",
      value: summary.active,
      icon: Truck,
      accent: "cyan",
    },
    {
      title: "تحویل شده",
      value: summary.delivered,
      icon: CheckCircle2,
      accent: "success",
    },
    {
      title: "پرداخت موفق",
      value: summary.paid,
      icon: CreditCard,
      accent: "warning",
    },
  ] as const;

  const accentMap = {
    purple: {
      wrapper:
        "border-[#7C3AED]/25 bg-[#7C3AED]/10 text-[#7C3AED]",
      hover: "hover:border-[#7C3AED]/45",
    },
    cyan: {
      wrapper:
        "border-[#22D3EE]/25 bg-[#22D3EE]/10 text-[#22D3EE]",
      hover: "hover:border-[#22D3EE]/45",
    },
    success: {
      wrapper:
        "border-[#22C55E]/25 bg-[#22C55E]/10 text-[#22C55E]",
      hover: "hover:border-[#22C55E]/45",
    },
    warning: {
      wrapper:
        "border-[#F59E0B]/25 bg-[#F59E0B]/10 text-[#F59E0B]",
      hover: "hover:border-[#F59E0B]/45",
    },
  } as const;

  return (
    <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const accent = accentMap[card.accent];

        return (
          <div
            key={card.title}
            className={`
              rounded-2xl
              border
              border-[#243047]
              bg-[#0F1726]
              p-4
              transition-all
              duration-300
              ${accent.hover}
            `}
          >
            <div className="flex items-center justify-between gap-3">
              <div
                className={`
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-xl
                  border
                  ${accent.wrapper}
                `}
              >
                <Icon size={15} />
              </div>

              <span className="text-xl font-extrabold tracking-tight text-[#F8FAFC]">
                {card.value.toLocaleString("fa-IR")}
              </span>
            </div>

            <p className="mt-4 text-[11px] font-medium text-slate-400">
              {card.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function ProductPreview({ item }: { item: OrderItem }) {
  const image = item.product?.images?.[0];
  const variantColor = item.variant?.color;

  return (
    <div
      className="
        flex
        min-w-0
        flex-1
        items-center
        gap-3
        rounded-xl
        border
        border-[#243047]
        bg-[#162033]
        p-2.5
      "
    >
      <div
        className="
          h-14
          w-14
          shrink-0
          overflow-hidden
          rounded-xl
          border
          border-[#243047]
          bg-[#0F1726]
        "
      >
        {image ? (
          <img
            src={image.startsWith("/") ? image : `/${image}`}
            alt={item.product?.title ?? item.productTitle}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#7C3AED]/50">
            <Package size={18} />
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p className="truncate text-xs font-bold tracking-tight text-[#F8FAFC]">
          {item.product?.title ?? item.productTitle}
        </p>

        <div className="mt-1 flex items-center gap-2">
          <span className="text-[10px] text-slate-500">تعداد:</span>

          <span className="text-[10px] font-bold text-[#F8FAFC]">
            {item.quantity.toLocaleString("fa-IR")}
          </span>
        </div>

        {variantColor && (
          <div className="mt-2 flex items-center gap-2">
            <span
              className="h-4 w-4 shrink-0 rounded-full border border-[#243047]"
              style={{
                backgroundColor: variantColor,
              }}
            />

            <span className="text-[10px] text-slate-400">
              رنگ: {variantColor}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const status = getOrderStatus(order.status);
  const payment = getPaymentStatus(order.paymentStatus);

  const StatusIcon = status.icon;

  return (
    <article
      className="
        overflow-hidden
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#7C3AED]/45
        hover:shadow-[0_18px_45px_rgba(0,0,0,0.28),0_0_25px_rgba(124,58,237,0.08)]
      "
    >
      {/* Header */}
      <div className="border-b border-[#243047] p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="
                  rounded-lg
                  border
                  border-[#7C3AED]/30
                  bg-[#7C3AED]/10
                  px-2.5
                  py-1
                  text-[10px]
                  font-bold
                  text-[#F8FAFC]
                "
              >
                #{order.id}
              </span>

              <span
                className={`
                  inline-flex
                  items-center
                  gap-1.5
                  rounded-lg
                  border
                  px-2.5
                  py-1
                  text-[10px]
                  font-bold
                  ${status.className}
                `}
              >
                <StatusIcon size={11} />
                {status.label}
              </span>
            </div>

            <div
              className="
                mt-4
                flex
                flex-wrap
                items-center
                gap-x-4
                gap-y-2
                text-[11px]
                text-slate-400
              "
            >
              <span>{formatDate(order.createdAt)}</span>

              <span className="h-1 w-1 rounded-full bg-[#243047]" />

              <span>ساعت {formatTime(order.createdAt)}</span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[10px] font-medium text-slate-500">
              مبلغ نهایی
            </p>

            <div className="mt-1 flex items-baseline justify-end gap-1">
              <span className="text-xl font-extrabold tracking-tight text-[#F8FAFC]">
                {formatPrice(order.totalPrice)}
              </span>

              <span className="text-[10px] text-slate-500">تومان</span>
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-bold tracking-tight text-[#F8FAFC]">
            محصولات سفارش
          </h3>

          <span className="text-[10px] text-slate-500">
            {order.items.length.toLocaleString("fa-IR")} قلم
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {order.items.map((item) => (
            <ProductPreview key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        className="
          flex
          flex-col
          gap-4
          border-t
          border-[#243047]
          bg-[#162033]/40
          p-5
          sm:flex-row
          sm:items-center
          sm:justify-between
          sm:p-6
        "
      >
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <CreditCard size={14} className="text-slate-500" />

            <div>
              <p className="text-[9px] text-slate-500">وضعیت پرداخت</p>

              <p
                className={`
                  mt-0.5
                  text-[11px]
                  font-bold
                  ${payment.className}
                `}
              >
                {payment.label}
              </p>
            </div>
          </div>

          <div className="h-7 w-px bg-[#243047]" />

          <div>
            <p className="text-[9px] text-slate-500">تعداد محصولات</p>

            <p className="mt-0.5 text-[11px] font-bold text-[#F8FAFC]">
              {order.items
                .reduce((sum, item) => sum + item.quantity, 0)
                .toLocaleString("fa-IR")}{" "}
              عدد
            </p>
          </div>
        </div>

        <Link
          href={`/dashboard/orders/${order.id}`}
          className="
            inline-flex
            h-10
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-gradient-to-r
            from-[#7C3AED]
            to-[#8B5CF6]
            px-5
            text-[11px]
            font-bold
            text-[#F8FAFC]
            transition-all
            duration-200
            hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
            active:scale-[0.98]
          "
        >
          مشاهده جزئیات
          <ArrowLeft size={13} />
        </Link>
      </div>
    </article>
  );
}

function EmptyOrders() {
  return (
    <div
      className="
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        px-6
        py-20
        text-center
      "
    >
      <div
        className="
          mx-auto
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          border
          border-[#7C3AED]/30
          bg-[#7C3AED]/10
          text-[#7C3AED]
        "
      >
        <ShoppingBag size={24} />
      </div>

      <h3 className="mt-6 text-base font-extrabold tracking-tight text-[#F8FAFC]">
        هنوز سفارشی ثبت نکرده‌اید
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-[11px] leading-6 text-slate-400">
        بعد از ثبت اولین سفارش، اطلاعات بازی‌ها و محصولات
        دیجیتال خریداری‌شده را در اینجا مشاهده خواهید کرد.
      </p>

      <Link
        href="/products"
        className="
          mt-7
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
        مشاهده بازی‌ها
        <ArrowLeft size={13} />
      </Link>
    </div>
  );
}

function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-[#EF4444]/25
        bg-[#EF4444]/10
        px-6
        py-20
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
          border-[#EF4444]/30
          bg-[#EF4444]/15
          text-[#EF4444]
        "
      >
        <XCircle size={22} />
      </div>

      <h3 className="mt-5 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
        {message}
      </h3>

      <p className="mt-2 text-[11px] leading-6 text-slate-400">
        لطفاً دوباره تلاش کنید.
      </p>

      <button
        onClick={onRetry}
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
        <RefreshCcw size={13} />
        تلاش مجدد
      </button>
    </div>
  );
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [cursor, setCursor] = useState<number | null>(null);

  const [hasMore, setHasMore] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(
    async (nextCursor: number | null = null) => {
      try {
        if (nextCursor === null) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }

        setError(null);

        const params = new URLSearchParams();

        params.set("limit", String(LIMIT));

        if (nextCursor !== null) {
          params.set("cursor", String(nextCursor));
        }

        const response = await fetch(
          `/api/orders?${params.toString()}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Unauthorized");
          }

          throw new Error(data.error || "Failed to fetch orders");
        }

        const result: OrdersResponse = data;

        setOrders((current) =>
          nextCursor === null
            ? result.orders
            : [...current, ...result.orders]
        );

        setCursor(result.nextCursor);
        setHasMore(result.hasMore);
      } catch (error) {
        console.error("Orders page error:", error);

        if (
          error instanceof Error &&
          error.message === "Unauthorized"
        ) {
          setError(
            "برای مشاهده سفارش‌ها ابتدا وارد حساب کاربری شوید."
          );
        } else {
          setError("دریافت سفارش‌ها با مشکل مواجه شد.");
        }
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <main dir="rtl" className="relative min-h-screen bg-[#080D18]">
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

      <div
        className="
          relative
          mx-auto
          max-w-6xl
          px-5
          py-8
          sm:px-6
          lg:px-8
        "
      >
        <PageHeader totalOrders={orders.length} />

        {/* <CartComponent /> */}

        {!loading && !error && orders.length > 0 && (
          <OrderSummary orders={orders} />
        )}

        <section>
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-[#7C3AED]/30
                    bg-[#7C3AED]/10
                    text-[#7C3AED]
                  "
                >
                  <Package size={17} />
                </div>

                <div>
                  <h2 className="text-base font-extrabold tracking-tight text-[#F8FAFC]">
                    تاریخچه سفارش‌ها
                  </h2>

                  <p className="mt-1 text-[11px] text-slate-400">
                    تمام خریدهای ثبت‌شده شما
                  </p>
                </div>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <OrderSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <ErrorState
              message={error}
              onRetry={() => fetchOrders(null)}
            />
          ) : orders.length === 0 ? (
            <EmptyOrders />
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}

              {hasMore && cursor !== null && (
                <div className="flex justify-center pt-5">
                  <button
                    disabled={loadingMore}
                    onClick={() => fetchOrders(cursor)}
                    className="
                      inline-flex
                      h-11
                      items-center
                      gap-2
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                      px-6
                      text-[11px]
                      font-bold
                      text-slate-200
                      transition-all
                      duration-200
                      hover:border-[#7C3AED]/50
                      hover:text-[#F8FAFC]
                      active:scale-[0.98]
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                    "
                  >
                    {loadingMore ? (
                      <>
                        <span
                          className="
                            h-4
                            w-4
                            animate-spin
                            rounded-full
                            border-2
                            border-slate-600
                            border-t-[#22D3EE]
                          "
                        />

                        در حال دریافت...
                      </>
                    ) : (
                      <>
                        سفارش‌های بیشتر
                        <ArrowLeft size={13} />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}