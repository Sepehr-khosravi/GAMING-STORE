"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import AuthShell from "@/components/auth/AuthShell";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    const normalizedPhone = phone.trim();

    if (!normalizedPhone) {
      setError("لطفاً شماره موبایل خود را وارد کنید.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          phoneNumber: normalizedPhone,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            "شماره موبایل وارد شده صحیح نیست."
        );
      }

      router.push(
        `/verify?phone=${encodeURIComponent(
          normalizedPhone
        )}&mode=login`
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "خطایی رخ داد. دوباره تلاش کنید."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="خوش آمدید"
      description="برای ورود به حساب کاربری، شماره موبایل خود را وارد کنید."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="phone"
            className="mb-2.5 block text-[11px] font-bold text-slate-300"
          >
            شماره موبایل
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            placeholder="09123456789"
            value={phone}
            onChange={(event) =>
              setPhone(event.target.value.replace(/[^\d۰-۹]/g, ""))
            }
            className="
              h-12
              w-full
              rounded-xl
              border
              border-[#243047]
              bg-[#162033]
              px-4
              text-sm
              text-[#F8FAFC]
              outline-none
              transition-all
              duration-200
              placeholder:text-slate-600
              focus:border-[#7C3AED]/60
              focus:ring-2
              focus:ring-[#7C3AED]/20
            "
            required
          />
        </div>

        {error && (
          <div
            role="alert"
            className="
              flex
              items-start
              gap-3
              rounded-xl
              border
              border-[#EF4444]/25
              bg-[#EF4444]/10
              px-4
              py-3
              text-[11px]
              leading-6
              text-[#EF4444]
            "
          >
            <span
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
            </span>

            <p>{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="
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
            text-[11px]
            font-bold
            text-[#F8FAFC]
            transition-all
            duration-200
            hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
            active:scale-[0.98]
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {loading ? (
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
              <span>در حال ارسال کد...</span>
            </>
          ) : (
            "دریافت کد ورود"
          )}
        </button>
      </form>

      <div className="mt-7 border-t border-[#243047] pt-6 text-center">
        <p className="text-[11px] font-medium text-slate-400">
          حساب کاربری ندارید؟
        </p>

        <Link
          href="/register"
          className="
            mt-1
            inline-block
            text-[11px]
            font-bold
            text-[#22D3EE]
            transition-colors
            duration-200
            hover:text-[#F8FAFC]
          "
        >
          ساخت حساب جدید
        </Link>
      </div>
    </AuthShell>
  );
}