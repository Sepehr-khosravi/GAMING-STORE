"use client";

import { useEffect, useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";

import {
  ArrowLeft,
  Check,
  Clock3,
  CreditCard,
  Home,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";

export default function PaymentCallbackPage() {
  const router = useRouter();

  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(true);

  const [success, setSuccess] = useState(false);

  const [message, setMessage] = useState("در حال بررسی پرداخت...");

  useEffect(() => {
    async function verify() {
      const authority = searchParams.get("Authority");

      const status = searchParams.get("Status");

      if (!authority) {
        setSuccess(false);

        setMessage("اطلاعات پرداخت معتبر نیست.");

        setLoading(false);

        return;
      }

      try {
        const response = await fetch(
          `/api/payment/verify?Authority=${encodeURIComponent(
            authority
          )}&Status=${encodeURIComponent(status || "")}`,
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.error || data.message || "تأیید پرداخت ناموفق بود."
          );
        }

        setSuccess(true);

        setMessage(
          "پرداخت شما با موفقیت تأیید شد و سفارش در حال پردازش است."
        );
      } catch (error) {
        setSuccess(false);

        setMessage(
          error instanceof Error ? error.message : "تأیید پرداخت ناموفق بود."
        );
      } finally {
        setLoading(false);
      }
    }

    verify();
  }, [searchParams]);

  if (loading) {
    return (
      <main
        dir="rtl"
        className="
          relative
          flex
          min-h-[calc(100vh-80px)]
          items-center
          justify-center
          bg-[#080D18]
          px-4
          py-10
          sm:px-6
        "
      >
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
            bottom-0
            left-0
            h-72
            w-72
            rounded-full
            bg-[#22D3EE]/[0.03]
            blur-[120px]
          "
        />

        <div className="relative w-full max-w-md">
          <div
            className="
              rounded-2xl
              border
              border-[#243047]
              bg-[#0F1726]
              p-7
              text-center
              shadow-[0_20px_60px_-25px_rgba(0,0,0,0.5)]
              sm:p-10
            "
          >
            <div
              className="
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-2xl
                border
                border-[#7C3AED]/30
                bg-[#7C3AED]/10
              "
            >
              <div
                className="
                  h-9
                  w-9
                  animate-spin
                  rounded-full
                  border-[3px]
                  border-[#243047]
                  border-t-[#22D3EE]
                "
              />
            </div>

            <div className="mt-7">
              <div className="mx-auto h-7 w-48 animate-pulse rounded-lg bg-[#162033]" />

              <div className="mx-auto mt-3 h-4 w-64 animate-pulse rounded-lg bg-[#162033]" />

              <div
                className="
                  mx-auto
                  mt-8
                  h-12
                  w-full
                  animate-pulse
                  rounded-2xl
                  border
                  border-[#243047]
                  bg-[#162033]
                "
              />
            </div>

            <div className="mt-7 flex items-center justify-center gap-2 text-[11px] font-medium text-slate-400">
              <ShieldCheck size={14} className="text-[#22D3EE]" />

              لطفاً صفحه را نبندید
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="
        relative
        flex
        min-h-[calc(100vh-80px)]
        items-center
        justify-center
        bg-[#080D18]
        px-4
        py-10
        sm:px-6
      "
    >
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
          bottom-0
          left-0
          h-72
          w-72
          rounded-full
          bg-[#22D3EE]/[0.03]
          blur-[120px]
        "
      />

      <div className="relative w-full max-w-lg">
        {/* Main Card */}
        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
            shadow-[0_20px_60px_-25px_rgba(0,0,0,0.5)]
          "
        >
          {/* Status */}
          <div
            className={`
              px-6
              pb-8
              pt-9
              text-center
              sm:px-10
              sm:pb-10
              sm:pt-11
              ${
                success
                  ? "bg-gradient-to-b from-[#22C55E]/[0.08] to-transparent"
                  : "bg-gradient-to-b from-[#EF4444]/[0.08] to-transparent"
              }
            `}
          >
            <div
              className={`
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-2xl
                border
                ${
                  success
                    ? "border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E] shadow-[0_0_30px_rgba(34,197,94,0.2)]"
                    : "border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444] shadow-[0_0_30px_rgba(239,68,68,0.2)]"
                }
              `}
            >
              {success ? (
                <Check size={36} strokeWidth={2.5} />
              ) : (
                <X size={36} strokeWidth={2.5} />
              )}
            </div>

            <div className="mt-7">
              <div
                className={`
                  mx-auto
                  inline-flex
                  items-center
                  gap-1.5
                  rounded-full
                  border
                  px-3
                  py-1.5
                  text-[11px]
                  font-bold
                  ${
                    success
                      ? "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E]"
                      : "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#EF4444]"
                  }
                `}
              >
                {success ? (
                  <>
                    <Check size={12} />
                    پرداخت موفق
                  </>
                ) : (
                  <>
                    <X size={12} />
                    پرداخت ناموفق
                  </>
                )}
              </div>

              <h1
                className="
                  mt-4
                  text-2xl
                  font-extrabold
                  tracking-tight
                  text-[#F8FAFC]
                  sm:text-3xl
                "
              >
                {success ? "پرداخت با موفقیت انجام شد" : "پرداخت انجام نشد"}
              </h1>

              <p
                className="
                  mx-auto
                  mt-3
                  max-w-md
                  text-xs
                  leading-7
                  text-slate-400
                  sm:text-sm
                "
              >
                {message}
              </p>
            </div>
          </div>

          {/* Details */}
          <div
            className="
              border-t
              border-[#243047]
              px-5
              py-5
              sm:px-7
              sm:py-6
            "
          >
            <div
              className="
                rounded-2xl
                border
                border-[#243047]
                bg-[#162033]
                p-4
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className={`
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    border
                    ${
                      success
                        ? "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E]"
                        : "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#EF4444]"
                    }
                  `}
                >
                  {success ? <ShoppingBag size={17} /> : <CreditCard size={17} />}
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold tracking-tight text-[#F8FAFC]">
                    {success
                      ? "سفارش شما ثبت شد"
                      : "پرداخت سفارش کامل نشد"}
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-slate-400">
                    {success
                      ? "می‌توانید وضعیت سفارش خود را مشاهده کنید."
                      : "می‌توانید دوباره از طریق سبد خرید اقدام کنید."}
                  </p>
                </div>
              </div>
            </div>

            {/* Info rows */}
            <div className="mt-4 space-y-1">
              <div className="flex items-center justify-between rounded-xl px-3 py-3">
                <span className="text-[11px] text-slate-500">وضعیت تراکنش</span>

                <span
                  className={`
                    text-[11px]
                    font-bold
                    ${
                      success
                        ? "text-[#22C55E]"
                        : "text-[#EF4444]"
                    }
                  `}
                >
                  {success ? "تأیید شده" : "ناموفق"}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl px-3 py-3">
                <span className="text-[11px] text-slate-500">وضعیت سفارش</span>

                <span className="text-[11px] font-bold tracking-tight text-[#F8FAFC]">
                  {success ? "در حال پردازش" : "در انتظار پرداخت"}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div
            className="
              border-t
              border-[#243047]
              p-5
              sm:p-7
            "
          >
            {success ? (
              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <button
                  type="button"
                  onClick={() => router.push("/dashboard/orders")}
                  className="
                    group
                    flex
                    h-12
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
                  "
                >
                  مشاهده سفارش‌های من

                  <ArrowLeft
                    size={15}
                    className="transition-transform duration-200 group-hover:-translate-x-1"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/")}
                  className="
                    flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-[#243047]
                    bg-[#162033]
                    px-5
                    text-[11px]
                    font-bold
                    text-slate-300
                    transition-all
                    duration-200
                    hover:border-[#7C3AED]/50
                    hover:text-[#F8FAFC]
                    active:scale-[0.99]
                  "
                >
                  <Home size={15} />

                  خانه
                </button>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <button
                  type="button"
                  onClick={() => router.push("/dashboard/cart")}
                  className="
                    group
                    flex
                    h-12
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
                  "
                >
                  بازگشت به سبد خرید

                  <ArrowLeft
                    size={15}
                    className="transition-transform duration-200 group-hover:-translate-x-1"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/dashboard/orders")}
                  className="
                    flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-[#243047]
                    bg-[#162033]
                    px-5
                    text-[11px]
                    font-bold
                    text-slate-300
                    transition-all
                    duration-200
                    hover:border-[#7C3AED]/50
                    hover:text-[#F8FAFC]
                    active:scale-[0.99]
                  "
                >
                  سفارش‌ها

                  <ShoppingBag size={15} />
                </button>
              </div>
            )}

            <div className="mt-5 flex items-center justify-center gap-1.5 text-[10px] font-medium text-slate-500">
              <ShieldCheck size={12} className="text-[#22C55E]" />

              اطلاعات پرداخت شما امن است
            </div>
          </div>
        </div>

        {/* Bottom hint */}
        <div className="mt-5 flex items-center justify-center gap-2 text-[11px] font-medium text-slate-500">
          <Clock3 size={13} />

          نتیجه پرداخت توسط درگاه بانکی تأیید شده است.
        </div>
      </div>
    </main>
  );
}