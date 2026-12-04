"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Loader2,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

import OrderHeader from "@/components/orders/OrderHeader";
import OrderStatus from "@/components/orders/OrderStatus";
import OrderTimeline from "@/components/orders/OrderTimeline";
import OrderItems from "@/components/orders/OrderItems";
import ShippingInfo from "@/components/orders/ShippingInfo";
import OrderSummary from "@/components/orders/OrderSummary";

export type OrderStatusType =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

export type PaymentStatusType =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED";

export type OrderItem = {
  id: number;
  productId: number;
  variantId: number | null;
  productTitle: string;
  productPrice: number | string;
  productOffer: number | string;
  quantity: number;
  totalPrice: number | string;
  createdAt?: string;
};

export type Order = {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  totalPrice: number | string;
  status: OrderStatusType;
  paymentStatus: PaymentStatusType;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
};

function formatPrice(value: number | string) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "۰";
  }

  return new Intl.NumberFormat("fa-IR").format(number);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [error, setError] = useState("");

  const orderId = params.id;

  const fetchOrder = useCallback(async () => {
    if (!orderId) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`/api/orders/${orderId}`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to get order");
      }

      setOrder(data.order);
    } catch (error) {
      console.error("Failed to fetch order:", error);

      setError(
        error instanceof Error ? error.message : "Failed to load order"
      );
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  /*
   * Payment is allowed only when:
   *
   * PENDING + PENDING -> Continue payment
   * PENDING + FAILED  -> Retry payment
   *
   * CANCELLED orders must not be paid again.
   */
  const canContinuePayment =
    order?.status === "PENDING" &&
    order.paymentStatus !== "PAID" &&
    order.paymentStatus !== "REFUNDED";

  const paymentButtonText =
    order?.paymentStatus === "FAILED"
      ? "تلاش مجدد برای پرداخت"
      : "ادامه پرداخت";

  async function handleContinuePayment() {
    if (!order || !canContinuePayment || paymentLoading) {
      return;
    }

    try {
      setPaymentLoading(true);
      setPaymentError("");

      /*
       * We intentionally do NOT send:
       *
       * - userId
       * - amount
       * - price
       * - payment information
       *
       * The server gets the authenticated user
       * from the session and calculates the
       * payment amount from the Order in DB.
       */
      const response = await fetch(
        `/api/orders/${order.id}/payment`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data?.error || "شروع پرداخت ناموفق بود.");
      }

      if (typeof data.paymentUrl !== "string" || !data.paymentUrl) {
        throw new Error("آدرس درگاه پرداخت دریافت نشد.");
      }

      window.location.href = data.paymentUrl;
    } catch (error) {
      console.error("Failed to continue payment:", error);

      setPaymentError(
        error instanceof Error ? error.message : "شروع پرداخت ناموفق بود."
      );

      setPaymentLoading(false);
    }
  }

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

        <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 w-48 rounded-xl bg-[#162033]" />

            <div
              className="
                h-32
                rounded-2xl
                border
                border-[#243047]
                bg-[#162033]
              "
            />

            <div
              className="
                h-28
                rounded-2xl
                border
                border-[#243047]
                bg-[#162033]
              "
            />

            <div
              className="
                h-36
                rounded-2xl
                border
                border-[#243047]
                bg-[#162033]
              "
            />

            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
              <div
                className="
                  h-96
                  rounded-2xl
                  border
                  border-[#243047]
                  bg-[#162033]
                "
              />

              <div
                className="
                  h-72
                  rounded-2xl
                  border
                  border-[#243047]
                  bg-[#162033]
                "
              />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="relative flex min-h-screen items-center justify-center bg-[#080D18] px-4">
        <div
          aria-hidden
          className="
            pointer-events-none
            absolute
            -top-40
            right-0
            h-72
            w-72
            rounded-full
            bg-[#7C3AED]/[0.05]
            blur-[110px]
          "
        />

        <div
          className="
            relative
            w-full
            max-w-md
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
            p-8
            text-center
          "
        >
          <div
            className="
              mx-auto
              mb-5
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              border
              border-[#EF4444]/30
              bg-[#EF4444]/10
              text-[#EF4444]
            "
          >
            <TriangleAlert size={24} />
          </div>

          <h1 className="text-base font-extrabold tracking-tight text-[#F8FAFC]">
            سفارش پیدا نشد
          </h1>

          <p className="mt-2 text-[11px] leading-6 text-slate-400">
            {error || "این سفارش وجود ندارد یا به آن دسترسی ندارید."}
          </p>

          <button
            type="button"
            onClick={() => router.push("/dashboard/orders")}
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
            بازگشت به سفارش‌ها
          </button>
        </div>
      </main>
    );
  }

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
          px-4
          py-6
          sm:px-6
          sm:py-8
          lg:px-8
        "
      >
        {/* Header */}
        <OrderHeader
          orderId={order.id}
          createdAt={formatDate(order.createdAt)}
        />

        {/* Order / Payment status */}
        <div className="mt-5 sm:mt-6">
          <OrderStatus
            status={order.status}
            paymentStatus={order.paymentStatus}
          />
        </div>

        {/* =====================================================
            CONTINUE PAYMENT
            ===================================================== */}

        {canContinuePayment && (
          <section
            className="
              mt-5
              overflow-hidden
              rounded-2xl
              border
              border-[#F59E0B]/25
              bg-[#0F1726]
              sm:mt-6
            "
          >
            <div className="relative p-5 sm:p-6">
              {/* Accent */}
              <div
                aria-hidden
                className="
                  absolute
                  inset-y-0
                  right-0
                  w-1
                  bg-gradient-to-b
                  from-[#7C3AED]
                  to-[#22D3EE]
                "
              />

              <div
                className="
                  flex
                  flex-col
                  gap-5
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  sm:gap-6
                "
              >
                {/* Information */}
                <div className="flex min-w-0 items-start gap-4">
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-[#F59E0B]/30
                      bg-[#F59E0B]/10
                      text-[#F59E0B]
                    "
                  >
                    <CreditCard size={20} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-extrabold tracking-tight text-[#F8FAFC] sm:text-base">
                        پرداخت سفارش تکمیل نشده
                      </h2>

                      {order.paymentStatus === "FAILED" && (
                        <span
                          className="
                            rounded-full
                            border
                            border-[#EF4444]/30
                            bg-[#EF4444]/10
                            px-2.5
                            py-1
                            text-[10px]
                            font-bold
                            text-[#EF4444]
                          "
                        >
                          پرداخت ناموفق
                        </span>
                      )}

                      {order.paymentStatus === "PENDING" && (
                        <span
                          className="
                            rounded-full
                            border
                            border-[#F59E0B]/30
                            bg-[#F59E0B]/10
                            px-2.5
                            py-1
                            text-[10px]
                            font-bold
                            text-[#F59E0B]
                          "
                        >
                          در انتظار پرداخت
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 max-w-xl text-[11px] leading-6 text-slate-400 sm:text-sm">
                      {order.paymentStatus === "FAILED"
                        ? "پرداخت قبلی این سفارش کامل نشده است. می‌توانید دوباره پرداخت را امتحان کنید."
                        : "برای تکمیل سفارش، پرداخت مبلغ سفارش را ادامه دهید."}
                    </p>
                  </div>
                </div>

                {/* Payment button */}
                <button
                  type="button"
                  onClick={handleContinuePayment}
                  disabled={paymentLoading}
                  className="
                    group
                    flex
                    h-12
                    w-full
                    shrink-0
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
                    active:scale-[0.99]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    sm:w-auto
                    sm:min-w-[190px]
                  "
                >
                  {paymentLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      در حال انتقال...
                    </>
                  ) : (
                    <>
                      <CreditCard size={15} />
                      {paymentButtonText}
                      <ArrowLeft
                        size={15}
                        className="transition-transform duration-200 group-hover:-translate-x-1"
                      />
                    </>
                  )}
                </button>
              </div>

              {/* Error */}
              {paymentError && (
                <div
                  className="
                    mt-4
                    flex
                    items-start
                    gap-2
                    rounded-xl
                    border
                    border-[#EF4444]/25
                    bg-[#EF4444]/10
                    p-3.5
                    text-[11px]
                    leading-6
                    text-[#EF4444]
                  "
                >
                  <TriangleAlert size={14} className="mt-0.5 shrink-0" />

                  <span>{paymentError}</span>
                </div>
              )}

              {/* Security */}
              <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-500">
                <ShieldCheck size={12} className="text-[#22C55E]" />
                مبلغ پرداخت توسط سرور بررسی و به درگاه ارسال می‌شود.
              </div>
            </div>
          </section>
        )}

        {/* Paid information */}
        {order.paymentStatus === "PAID" && (
          <section
            className="
              mt-5
              rounded-2xl
              border
              border-[#22C55E]/25
              bg-[#0F1726]
              sm:mt-6
            "
          >
            <div className="flex items-center gap-4 p-5 sm:p-6">
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#22C55E]/30
                  bg-[#22C55E]/10
                  text-[#22C55E]
                "
              >
                <CheckCircle2 size={22} />
              </div>

              <div>
                <h2 className="text-sm font-extrabold tracking-tight text-[#F8FAFC] sm:text-base">
                  پرداخت با موفقیت انجام شده
                </h2>

                <p className="mt-1 text-[11px] leading-6 text-slate-400 sm:text-sm">
                  پرداخت این سفارش تأیید شده و سفارش شما در حال پردازش است.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Cancelled information */}
        {order.status === "CANCELLED" && (
          <section
            className="
              mt-5
              rounded-2xl
              border
              border-[#EF4444]/25
              bg-[#0F1726]
              sm:mt-6
            "
          >
            <div className="flex items-start gap-4 p-5 sm:p-6">
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-[#EF4444]/30
                  bg-[#EF4444]/10
                  text-[#EF4444]
                "
              >
                <TriangleAlert size={20} />
              </div>

              <div>
                <h2 className="text-sm font-extrabold tracking-tight text-[#F8FAFC] sm:text-base">
                  این سفارش لغو شده است
                </h2>

                <p className="mt-1 text-[11px] leading-6 text-slate-400 sm:text-sm">
                  این سفارش دیگر قابل پرداخت نیست. برای خرید مجدد، باید یک
                  سفارش جدید ایجاد شود.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Timeline */}
        <div className="mt-5 sm:mt-6">
          <OrderTimeline status={order.status} createdAt={order.createdAt} />
        </div>

        {/* Main content */}
        <div className="mt-5 grid gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-5 sm:space-y-6">
            <OrderItems items={order.items} formatPrice={formatPrice} />

            <ShippingInfo
              firstName={order.firstName}
              lastName={order.lastName}
              phone={order.phone}
              address={order.address}
            />
          </div>

          <OrderSummary
            totalPrice={order.totalPrice}
            items={order.items}
            formatPrice={formatPrice}
          />
        </div>
      </div>
    </main>
  );
}