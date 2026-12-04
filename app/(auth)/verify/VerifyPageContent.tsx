"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import AuthShell from "@/components/auth/AuthShell";

type VerifyPurpose = "login" | "register";

export default function VerifyPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const phone = searchParams.get("phone");
  const mode = searchParams.get("mode");

  const purpose: VerifyPurpose | null =
    mode === "login" || mode === "register" ? mode : null;

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!phone || !purpose) {
      router.replace("/login");
    }
  }, [phone, purpose, router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!phone || !purpose) {
      return;
    }

    if (code.length !== 6) {
      setError("کد تایید باید ۶ رقم باشد.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          phoneNumber: phone,
          code,
          purpose,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || "کد وارد شده صحیح نیست."
        );
      }

      router.replace("/");
      // router.refresh();
      //after 3seccond!
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "کد تایید صحیح نیست."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!phone || !purpose) {
    return null;
  }

  return (
    <AuthShell
      title="تایید شماره موبایل"
      description={`کد تایید ارسال شده به ${phone} را وارد کنید.`}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="code"
            className="mb-2.5 block text-[11px] font-bold text-slate-300"
          >
            کد تایید
          </label>

          <input
            id="code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            dir="ltr"
            maxLength={6}
            placeholder="••••••"
            value={code}
            onChange={(event) => {
              const value = event.target.value.replace(/\D/g, "");

              setCode(value.slice(0, 6));
            }}
            className="
              h-16
              w-full
              rounded-2xl
              border
              border-[#243047]
              bg-[#162033]
              px-4
              text-center
              text-2xl
              font-extrabold
              tracking-[0.65em]
              text-[#F8FAFC]
              outline-none
              transition-all
              duration-200
              placeholder:text-slate-600
              placeholder:tracking-[0.45em]
              focus:border-[#7C3AED]/60
              focus:bg-[#162033]
              focus:ring-2
              focus:ring-[#7C3AED]/20
              sm:text-3xl
            "
            required
          />

          <p className="mt-2 text-center text-[11px] text-slate-500">
            کد ۶ رقمی ارسال شده را وارد کنید
          </p>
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
          disabled={loading || code.length !== 6}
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
            disabled:opacity-40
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
              <span>در حال بررسی...</span>
            </>
          ) : (
            "تایید و ورود"
          )}
        </button>
      </form>

      <div className="mt-7 border-t border-[#243047] pt-6 text-center">
        <p className="text-[11px] font-medium text-slate-400">
          شماره اشتباه است؟
        </p>

        <Link
          href={purpose === "register" ? "/register" : "/login"}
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
          تغییر شماره موبایل
        </Link>
      </div>
    </AuthShell>
  );
}