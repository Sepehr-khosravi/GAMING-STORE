"use client";

import Link from "next/link";
import {
  UserRound,
  MapPin,
  ShoppingBag,
  Heart,
  LogOut,
  ChevronLeft,
} from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  if (isLoading) {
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

        <div className="relative mx-auto max-w-6xl px-5 py-10">
          <div
            className="
              h-40
              animate-pulse
              rounded-2xl
              border
              border-[#243047]
              bg-[#162033]
            "
          />

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="
                  h-28
                  animate-pulse
                  rounded-2xl
                  border
                  border-[#243047]
                  bg-[#162033]
                "
              />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <main className="relative flex min-h-screen items-center justify-center bg-[#080D18] px-5">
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

        <div className="relative w-full max-w-md text-center">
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
            <UserRound size={24} />
          </div>

          <h1 className="mt-5 text-base font-extrabold tracking-tight text-[#F8FAFC]">
            برای مشاهده این صفحه وارد شوید
          </h1>

          <Link
            href="/login"
            className="
              mt-5
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-[#7C3AED]
              to-[#8B5CF6]
              px-6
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
            ورود به حساب
          </Link>
        </div>
      </main>
    );
  }

  const initials = `${user.firstName?.charAt(0) || ""}${user.lastName?.charAt(0) || ""}`;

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

      <div className="relative mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <section
          className="
            relative
            overflow-hidden
            rounded-2xl
            border
            border-[#7C3AED]/40
            bg-gradient-to-br
            from-[#0F1726]
            via-[#0F1726]
            to-[#7C3AED]/10
            p-6
            text-[#F8FAFC]
            shadow-[0_20px_60px_-30px_rgba(124,58,237,0.4)]
            sm:p-8
          "
        >
          <div
            className="
              relative
              z-10
              flex
              flex-col
              gap-6
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <div className="flex items-center gap-4">
              <div
                className="
                  flex
                  h-16
                  w-16
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-[#7C3AED]
                  to-[#22D3EE]
                  text-lg
                  font-extrabold
                  text-[#F8FAFC]
                "
              >
                {initials || "U"}
              </div>

              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#22D3EE]">
                  Account
                </p>

                <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  سلام، {user.firstName}
                </h1>

                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  به حساب کاربری خودت خوش آمدی.
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              className="
                flex
                w-fit
                items-center
                gap-2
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
                active:scale-[0.97]
              "
            >
              <LogOut size={14} />
              خروج از حساب
            </button>
          </div>

          {/* Decorative rings */}
          <div
            aria-hidden
            className="
              absolute
              -right-20
              -top-20
              h-52
              w-52
              rounded-full
              border
              border-[#7C3AED]/15
            "
          />
          <div
            aria-hidden
            className="
              absolute
              -bottom-32
              right-32
              h-64
              w-64
              rounded-full
              border
              border-[#22D3EE]/10
            "
          />
        </section>

        {/* Quick Actions */}
        <section className="mt-6 grid gap-4 sm:grid-cols-4">
          <DashboardCard
            href="/dashboard/orders"
            icon={<ShoppingBag size={20} />}
            title="سفارش‌های من"
            description="مشاهده سفارش‌های اخیر"
          />

          <DashboardCard
            href="/dashboard/favorites"
            icon={<Heart size={20} />}
            title="علاقه‌مندی‌ها"
            description="محصولات ذخیره‌شده"
          />

          <DashboardCard
            href="/cart"
            icon={<ShoppingBag size={20} />}
            title="سبد خرید"
            description="مشاهده محصولات در سبد خرید"
          />

          <DashboardCard
            href="/dashboard/profile"
            icon={<UserRound size={20} />}
            title="اطلاعات حساب"
            description="مدیریت مشخصات شخصی"
          />
        </section>

        {/* Account information */}
        <section
          className="
            mt-6
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
            p-5
            sm:p-7
          "
        >
          <div className="mb-6 flex items-center justify-between">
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
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.25em]
                    text-[#22D3EE]
                  "
                >
                  Account
                </span>
              </div>

              <h2 className="mt-1.5 text-base font-extrabold tracking-tight text-[#F8FAFC]">
                اطلاعات حساب
              </h2>
            </div>

            <UserRound size={18} className="text-[#7C3AED]/60" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <InfoItem
              label="نام و نام خانوادگی"
              value={`${user.firstName} ${user.lastName}`}
            />

            <InfoItem label="شماره موبایل" value={user.phoneNumber} />

            <InfoItem
              label="وضعیت شماره موبایل"
              value={user.phoneVerified ? "تأیید شده" : "تأیید نشده"}
            />

            <InfoItem
              label="آدرس"
              value={user.address || "هنوز ثبت نشده"}
              icon={<MapPin size={14} />}
            />
          </div>
        </section>

        {/* Bottom */}
        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="
              group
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
            بازگشت به فروشگاه

            <ChevronLeft
              size={13}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </main>
  );
}

function DashboardCard({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="
        group
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        p-5
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#7C3AED]/45
        hover:shadow-[0_18px_45px_rgba(0,0,0,0.28),0_0_25px_rgba(124,58,237,0.08)]
      "
    >
      <div
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
          border
          border-[#7C3AED]/30
          bg-[#7C3AED]/10
          text-[#7C3AED]
          transition-all
          duration-300
          group-hover:border-[#7C3AED]/60
          group-hover:bg-[#7C3AED]/20
          group-hover:text-[#F8FAFC]
        "
      >
        {icon}
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-bold tracking-tight text-[#F8FAFC]">
          {title}
        </h3>

        <p className="mt-1 text-[11px] text-slate-400">{description}</p>
      </div>

      <ChevronLeft
        size={15}
        className="
          mr-auto
          text-slate-500
          transition-all
          duration-300
          group-hover:-translate-x-1
          group-hover:text-[#22D3EE]
        "
      />
    </Link>
  );
}

function InfoItem({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className="
        min-w-0
        rounded-xl
        border
        border-[#243047]
        bg-[#162033]
        p-3
        sm:p-4
      "
    >
      <p className="truncate text-[10px] font-medium text-slate-500 sm:text-[11px]">
        {label}
      </p>

      <div className="mt-2 flex min-w-0 items-center gap-2">
        {icon && (
          <span className="shrink-0 text-[#22D3EE]">{icon}</span>
        )}

        <p className="min-w-0 flex-1 truncate text-xs font-bold tracking-tight text-[#F8FAFC] sm:text-sm">
          {value}
        </p>
      </div>
    </div>
  );
}