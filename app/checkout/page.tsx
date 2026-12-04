"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  CreditCard,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  UserRound,
} from "lucide-react";

type CheckoutUser = {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
};

type Product = {
  id: number;
  title: string;
  price: number | string;
  offer: number | string | null;
  images: string[];
  count: number;
};

type ProductVariant = {
  id: number;
  productId: number;
  color: string | null;
  count: number;
  isActive: boolean;
};

type CartItem = {
  id: number;
  quantity: number;
  product: Product;
  variantId: number | null;
  variant: ProductVariant | null;
};

type Cart = {
  id: number;
  items: CartItem[];
};

function formatPrice(value: number) {
  return `${Math.round(value).toLocaleString("fa-IR")} تومان`;
}

function getFinalPrice(price: number, offer: number | string | null) {
  const discount = offer === null ? 0 : Number(offer);

  return price * (1 - discount / 100);
}

export default function CheckoutPage() {
  const router = useRouter();

  const [user, setUser] = useState<CheckoutUser | null>(null);

  const [cart, setCart] = useState<Cart | null>(null);

  const [loading, setLoading] = useState(true);

  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/api/checkout", {
          cache: "no-store",
        });

        if (response.status === 401) {
          router.push("/login");
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "خطا در دریافت اطلاعات");
        }

        setUser(data.user);
        setCart(data.cart);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "خطا در دریافت اطلاعات"
        );
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [router]);

  const total = useMemo(() => {
    if (!cart) return 0;

    return cart.items.reduce((sum, item) => {
      const price = Number(item.product.price);

      const finalPrice = getFinalPrice(price, item.product.offer);

      return sum + finalPrice * item.quantity;
    }, 0);
  }, [cart]);

  const totalItems = useMemo(() => {
    if (!cart) return 0;

    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  function updateField(field: keyof CheckoutUser, value: string) {
    setUser((current) =>
      current
        ? {
            ...current,
            [field]: value,
          }
        : current
    );
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!user || !cart) return;

    setError("");

    if (!user.firstName.trim()) {
      setError("لطفاً نام خود را وارد کنید.");
      return;
    }

    if (!user.lastName.trim()) {
      setError("لطفاً نام خانوادگی خود را وارد کنید.");
      return;
    }

    if (!/^09\d{9}$/.test(user.phone.trim())) {
      setError(
        "شماره موبایل باید با اعداد انگلیسی و به صورت 09xxxxxxxxx باشد."
      );
      return;
    }

    if (!user.address.trim()) {
      setError("لطفاً آدرس ارسال را وارد کنید.");
      return;
    }

    if (!cart.items.length) {
      setError("سبد خرید شما خالی است.");
      return;
    }

    setSubmitting(true);

    try {
      const orderResponse = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          address: user.address,
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || "خطا در ایجاد سفارش");
      }

      const orderId = orderData.order.orderId;

      const paymentResponse = await fetch("/api/payment/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
        }),
      });

      const paymentData = await paymentResponse.json();

      if (!paymentResponse.ok) {
        throw new Error(paymentData.error || "خطا در شروع پرداخت");
      }

      window.location.href = paymentData.paymentUrl;
    } catch (error) {
      setError(error instanceof Error ? error.message : "خطایی رخ داد.");

      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main dir="rtl" className="relative min-h-screen bg-[#080D18]">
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

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="animate-pulse">
            <div className="h-5 w-28 rounded-full bg-[#162033]" />

            <div className="mt-4 h-10 w-64 rounded-xl bg-[#162033]" />

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div
                className="
                  h-[600px]
                  rounded-2xl
                  border
                  border-[#243047]
                  bg-[#162033]
                "
              />
              <div
                className="
                  h-[500px]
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

  if (!user || !cart) {
    return null;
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
          max-w-7xl
          px-4
          py-6
          sm:px-6
          sm:py-8
          lg:px-8
          lg:py-12
        "
      >
        {/* Header */}
        <header className="mb-8 sm:mb-10">
          <button
            type="button"
            onClick={() => router.push("/cart")}
            className="
              group
              mb-5
              flex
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
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />

            بازگشت به سبد خرید
          </button>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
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

                <span
                  className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.25em]
                    text-[#22D3EE]
                  "
                >
                  Checkout
                </span>
              </div>

              <h1
                className="
                  text-3xl
                  font-extrabold
                  tracking-tight
                  text-[#F8FAFC]
                  sm:text-4xl
                "
              >
                نهایی کردن خرید
              </h1>

              <p
                className="
                  mt-2
                  max-w-xl
                  text-xs
                  leading-6
                  text-slate-400
                  sm:text-sm
                "
              >
                اطلاعات ارسال را بررسی کنید و سفارش خود را برای پرداخت نهایی
                ثبت کنید.
              </p>
            </div>

            <div
              className="
                flex
                items-center
                gap-2
                self-start
                rounded-full
                border
                border-[#243047]
                bg-[#0F1726]
                px-3.5
                py-2
                text-[11px]
                font-bold
                text-slate-300
                sm:self-auto
              "
            >
              <span
                className="
                  flex
                  h-6
                  w-6
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-[#7C3AED]
                  to-[#22D3EE]
                  text-[10px]
                  font-bold
                  text-[#F8FAFC]
                "
              >
                {totalItems}
              </span>

              کالا در سفارش
            </div>
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="
            grid
            items-start
            gap-5
            lg:grid-cols-[minmax(0,1fr)_380px]
            lg:gap-6
          "
        >
          {/* Main */}
          <div className="min-w-0 space-y-5">
            {/* Progress */}
            <div
              className="
                hidden
                rounded-2xl
                border
                border-[#243047]
                bg-[#0F1726]
                p-5
                sm:block
              "
            >
              <div className="flex items-center">
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-[#22C55E]/40
                      bg-[#22C55E]/10
                      text-[#22C55E]
                    "
                  >
                    <Check size={15} />
                  </div>

                  <div>
                    <p className="text-[10px] font-medium text-slate-500">
                      مرحله ۱
                    </p>

                    <p className="text-[11px] font-bold tracking-tight text-[#F8FAFC]">
                      سبد خرید
                    </p>
                  </div>
                </div>

                <div
                  className="
                    mx-5
                    h-px
                    flex-1
                    bg-gradient-to-r
                    from-[#7C3AED]
                    to-[#22D3EE]
                  "
                />

                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-xl
                      bg-gradient-to-br
                      from-[#7C3AED]
                      to-[#8B5CF6]
                      text-[#F8FAFC]
                      shadow-[0_0_20px_rgba(124,58,237,0.35)]
                    "
                  >
                    <UserRound size={15} />
                  </div>

                  <div>
                    <p className="text-[10px] font-medium text-[#22D3EE]">
                      مرحله ۲
                    </p>

                    <p className="text-[11px] font-bold tracking-tight text-[#F8FAFC]">
                      اطلاعات ارسال
                    </p>
                  </div>
                </div>

                <div className="mx-5 h-px flex-1 bg-[#243047]" />

                <div className="flex items-center gap-3 opacity-40">
                  <div
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                      text-slate-500
                    "
                  >
                    <CreditCard size={15} />
                  </div>

                  <div>
                    <p className="text-[10px] font-medium text-slate-500">
                      مرحله ۳
                    </p>

                    <p className="text-[11px] font-bold tracking-tight text-slate-400">
                      پرداخت
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping */}
            <section
              className="
                overflow-hidden
                rounded-2xl
                border
                border-[#243047]
                bg-[#0F1726]
              "
            >
              <div
                className="
                  border-b
                  border-[#243047]
                  px-5
                  py-5
                  sm:px-7
                  sm:py-6
                "
              >
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-[#7C3AED]/30
                      bg-[#7C3AED]/10
                      text-[#7C3AED]
                    "
                  >
                    <MapPin size={18} />
                  </div>

                  <div>
                    <h2 className="text-base font-extrabold tracking-tight text-[#F8FAFC]">
                      اطلاعات ارسال
                    </h2>

                    <p className="mt-1 text-[11px] text-slate-400">
                      اطلاعاتی که برای این سفارش استفاده می‌شود
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* First name */}
                  <label className="block">
                    <span className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-300">
                      نام
                    </span>

                    <div className="relative">
                      <UserRound
                        size={15}
                        className="
                          pointer-events-none
                          absolute
                          right-4
                          top-1/2
                          -translate-y-1/2
                          text-[#22D3EE]
                        "
                      />

                      <input
                        value={user.firstName}
                        onChange={(event) =>
                          updateField("firstName", event.target.value)
                        }
                        autoComplete="given-name"
                        placeholder="مثلاً سپهر"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-[#243047]
                          bg-[#162033]
                          pr-11
                          pl-4
                          text-sm
                          font-medium
                          text-[#F8FAFC]
                          outline-none
                          transition-all
                          duration-200
                          placeholder:text-slate-600
                          hover:border-[#7C3AED]/40
                          focus:border-[#7C3AED]/60
                          focus:ring-2
                          focus:ring-[#7C3AED]/20
                        "
                      />
                    </div>
                  </label>

                  {/* Last name */}
                  <label className="block">
                    <span className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-300">
                      نام خانوادگی
                    </span>

                    <div className="relative">
                      <UserRound
                        size={15}
                        className="
                          pointer-events-none
                          absolute
                          right-4
                          top-1/2
                          -translate-y-1/2
                          text-[#22D3EE]
                        "
                      />

                      <input
                        value={user.lastName}
                        onChange={(event) =>
                          updateField("lastName", event.target.value)
                        }
                        autoComplete="family-name"
                        placeholder="نام خانوادگی"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-[#243047]
                          bg-[#162033]
                          pr-11
                          pl-4
                          text-sm
                          font-medium
                          text-[#F8FAFC]
                          outline-none
                          transition-all
                          duration-200
                          placeholder:text-slate-600
                          hover:border-[#7C3AED]/40
                          focus:border-[#7C3AED]/60
                          focus:ring-2
                          focus:ring-[#7C3AED]/20
                        "
                      />
                    </div>
                  </label>
                </div>

                {/* Phone */}
                <label className="mt-5 block">
                  <span className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-300">
                    شماره موبایل
                  </span>

                  <div className="relative">
                    <Phone
                      size={15}
                      className="
                        pointer-events-none
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-[#22D3EE]
                      "
                    />

                    <input
                      value={user.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      inputMode="numeric"
                      autoComplete="tel"
                      dir="ltr"
                      placeholder="09123456789"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-[#243047]
                        bg-[#162033]
                        px-4
                        pr-11
                        text-left
                        text-sm
                        font-medium
                        tracking-wide
                        text-[#F8FAFC]
                        outline-none
                        transition-all
                        duration-200
                        placeholder:text-slate-600
                        hover:border-[#7C3AED]/40
                        focus:border-[#7C3AED]/60
                        focus:ring-2
                        focus:ring-[#7C3AED]/20
                      "
                    />
                  </div>

                  <p className="mt-2 text-[10px] text-slate-500">
                    شماره موبایل را با اعداد انگلیسی وارد کنید.
                  </p>
                </label>

                {/* Address */}
                <label className="mt-5 block">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-300">
                      آدرس کامل
                    </span>

                    <span className="text-[10px] text-slate-500">
                      آدرس تحویل سفارش
                    </span>
                  </div>

                  <textarea
                    value={user.address}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                    rows={5}
                    autoComplete="street-address"
                    placeholder="استان، شهر، خیابان، کوچه، پلاک و واحد..."
                    className="
                      w-full
                      resize-none
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                      px-4
                      py-3.5
                      text-sm
                      font-medium
                      leading-7
                      text-[#F8FAFC]
                      outline-none
                      transition-all
                      duration-200
                      placeholder:text-slate-600
                      hover:border-[#7C3AED]/40
                      focus:border-[#7C3AED]/60
                      focus:ring-2
                      focus:ring-[#7C3AED]/20
                    "
                  />
                </label>

                {error && (
                  <div
                    className="
                      mt-5
                      flex
                      items-start
                      gap-3
                      rounded-xl
                      border
                      border-[#EF4444]/25
                      bg-[#EF4444]/10
                      px-4
                      py-3.5
                      text-[11px]
                      leading-6
                      text-[#EF4444]
                    "
                  >
                    <div
                      className="
                        mt-0.5
                        flex
                        h-5
                        w-5
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#EF4444]/20
                        text-[11px]
                        font-black
                      "
                    >
                      !
                    </div>

                    <span>{error}</span>
                  </div>
                )}
              </div>
            </section>

            {/* Security */}
            <div
              className="
                flex
                items-start
                gap-3
                rounded-2xl
                border
                border-[#243047]
                bg-[#0F1726]
                p-4
                sm:p-5
              "
            >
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
                  border-[#22C55E]/30
                  bg-[#22C55E]/10
                  text-[#22C55E]
                "
              >
                <ShieldCheck size={18} />
              </div>

              <div>
                <p className="text-sm font-extrabold tracking-tight text-[#F8FAFC]">
                  پرداخت امن
                </p>

                <p className="mt-1 text-[11px] leading-5 text-slate-400">
                  اطلاعات سفارش شما امن نگه داشته می‌شود و پرداخت از طریق
                  درگاه بانکی انجام خواهد شد.
                </p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <aside className="h-fit lg:sticky lg:top-6">
            <div
              className="
                overflow-hidden
                rounded-2xl
                border
                border-[#243047]
                bg-[#0F1726]
              "
            >
              {/* Summary header */}
              <div className="border-b border-[#243047] p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-extrabold tracking-tight text-[#F8FAFC]">
                      خلاصه سفارش
                    </h2>

                    <p className="mt-1 text-[11px] text-slate-400">
                      {totalItems.toLocaleString("fa-IR")} کالا
                    </p>
                  </div>

                  <div
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-[#7C3AED]
                      to-[#22D3EE]
                      text-[#F8FAFC]
                    "
                  >
                    <ShoppingBag size={18} />
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="max-h-[390px] overflow-y-auto p-5 sm:p-6">
                <div className="space-y-5">
                  {cart.items.map((item) => {
                    const price = Number(item.product.price);

                    const offer =
                      item.product.offer === null
                        ? 0
                        : Number(item.product.offer);

                    const finalPrice = getFinalPrice(price, offer);

                    const itemTotal = finalPrice * item.quantity;

                    const image = item.product.images?.[0];

                    const variantColor = item.variant?.color ?? null;

                    return (
                      <div key={item.id} className="flex gap-3">
                        {/* Product image */}
                        <div
                          className="
                            relative
                            h-16
                            w-16
                            shrink-0
                            overflow-hidden
                            rounded-xl
                            border
                            border-[#243047]
                            bg-[#162033]
                          "
                        >
                          {image ? (
                            <img
                              src={image}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[#7C3AED]/50">
                              <Package size={20} />
                            </div>
                          )}

                          <span
                            className="
                              absolute
                              bottom-1
                              right-1
                              flex
                              min-w-5
                              items-center
                              justify-center
                              rounded-md
                              bg-gradient-to-br
                              from-[#7C3AED]
                              to-[#8B5CF6]
                              px-1.5
                              py-0.5
                              text-[9px]
                              font-bold
                              text-[#F8FAFC]
                            "
                          >
                            {item.quantity}
                          </span>
                        </div>

                        {/* Info */}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[11px] font-bold leading-5 tracking-tight text-[#F8FAFC] sm:text-xs">
                            {item.product.title}
                          </p>

                          <div className="mt-1.5 flex flex-wrap items-center gap-2">
                            {variantColor && (
                              <span
                                className="
                                  inline-flex
                                  items-center
                                  gap-1.5
                                  rounded-md
                                  border
                                  border-[#243047]
                                  bg-[#162033]
                                  px-1.5
                                  py-0.5
                                  text-[10px]
                                  font-medium
                                  text-slate-400
                                "
                              >
                                <span
                                  className="
                                    h-2.5
                                    w-2.5
                                    rounded-full
                                    border
                                    border-[#243047]/60
                                  "
                                  style={{
                                    backgroundColor: variantColor,
                                  }}
                                />

                                رنگ
                              </span>
                            )}

                            {offer > 0 && (
                              <span
                                className="
                                  rounded-md
                                  border
                                  border-[#22C55E]/25
                                  bg-[#22C55E]/10
                                  px-1.5
                                  py-0.5
                                  text-[10px]
                                  font-bold
                                  text-[#22C55E]
                                "
                              >
                                {offer.toLocaleString("fa-IR")}٪ تخفیف
                              </span>
                            )}
                          </div>

                          <div className="mt-2">
                            <p className="text-xs font-extrabold tracking-tight text-[#F8FAFC] sm:text-sm">
                              {Math.round(itemTotal).toLocaleString("fa-IR")}
                            </p>

                            <p className="mt-0.5 text-[10px] text-slate-500">
                              تومان
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Price */}
              <div className="border-t border-[#243047] p-5 sm:p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">تعداد کالا</span>

                    <span className="font-bold tracking-tight text-[#F8FAFC]">
                      {totalItems.toLocaleString("fa-IR")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">هزینه ارسال</span>

                    <span className="font-bold text-[#22C55E]">رایگان</span>
                  </div>
                </div>

                <div className="my-5 border-t border-dashed border-[#243047]" />

                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-medium text-slate-500">
                      مبلغ قابل پرداخت
                    </p>

                    <p className="mt-1 text-xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-2xl">
                      {Math.round(total).toLocaleString("fa-IR")}
                    </p>
                  </div>

                  <span className="pb-1 text-[10px] font-medium text-slate-500">
                    تومان
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="
                    group
                    mt-6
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
                    px-5
                    text-[11px]
                    font-bold
                    text-[#F8FAFC]
                    transition-all
                    duration-200
                    hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
                    active:scale-[0.99]
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                >
                  {submitting ? (
                    <>
                      <span
                        className="
                          h-4
                          w-4
                          animate-spin
                          rounded-full
                          border-2
                          border-[#F8FAFC]/25
                          border-t-[#F8FAFC]
                        "
                      />

                      در حال آماده‌سازی پرداخت...
                    </>
                  ) : (
                    <>
                      ادامه و پرداخت

                      <ArrowLeft
                        size={15}
                        className="transition-transform duration-200 group-hover:-translate-x-1"
                      />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/cart")}
                  disabled={submitting}
                  className="
                    mt-2.5
                    flex
                    h-12
                    w-full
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
                    disabled:opacity-50
                  "
                >
                  <ChevronLeft size={14} />

                  ویرایش سبد خرید
                </button>

                <div className="mt-5 flex items-center justify-center gap-2 text-[10px] font-medium text-slate-500">
                  <ShieldCheck size={12} className="text-[#22C55E]" />

                  پرداخت امن و محافظت‌شده
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}