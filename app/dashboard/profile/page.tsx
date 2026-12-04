"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Loader2,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";
import Link from "next/link";

import { useAuth } from "@/contexts/AuthContext";

type ProfileForm = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string;
};

export default function ProfilePage() {
  const {
    user,
    isAuthenticated,
    isLoading: authLoading,
    refreshAuth,
  } = useAuth();

  const [form, setForm] = useState<ProfileForm>({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    setForm({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      phoneNumber: user.phoneNumber || "",
      address: user.address || "",
    });

    setLoading(false);
  }, [user]);

  const handleChange = (field: keyof ProfileForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setSuccess(false);
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSaving(true);
    setSuccess(false);
    setError("");

    try {
      const response = await fetch("/api/auth/me", {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          address: form.address,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || "ذخیره اطلاعات انجام نشد.");
      }

      await refreshAuth();

      setSuccess(true);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "خطایی هنگام ذخیره اطلاعات رخ داد."
      );
    } finally {
      setSaving(false);
    }
  };

  if (authLoading || loading) {
    return <ProfileSkeleton />;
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
            برای مشاهده پروفایل وارد شوید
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
            ورود
          </Link>
        </div>
      </main>
    );
  }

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

      <div className="relative mx-auto max-w-4xl px-5 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="
              group
              mb-5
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
            بازگشت به داشبورد
          </Link>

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
                  tracking-[0.25em]
                  text-[#22D3EE]
                "
              >
                Profile
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-3xl">
              اطلاعات حساب
            </h1>

            <p className="mt-2 text-xs text-slate-400 sm:text-sm">
              اطلاعات شخصی و آدرس خود را مدیریت کنید.
            </p>
          </div>
        </div>

        {/* Profile Card */}
        <section
          className="
            overflow-hidden
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
          "
        >
          {/* Profile heading */}
          <div
            className="
              flex
              items-center
              gap-4
              border-b
              border-[#243047]
              p-6
              sm:p-8
            "
          >
            <div
              className="
                flex
                h-14
                w-14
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
              {user.firstName?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <h2 className="text-sm font-extrabold tracking-tight text-[#F8FAFC]">
                {user.firstName} {user.lastName}
              </h2>

              <p className="mt-1 text-[11px] text-slate-400">
                {user.phoneNumber}
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <InputField
                label="نام"
                value={form.firstName}
                onChange={(value) => handleChange("firstName", value)}
                icon={<UserRound size={15} />}
              />

              <InputField
                label="نام خانوادگی"
                value={form.lastName}
                onChange={(value) => handleChange("lastName", value)}
              />

              {/* Phone */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-[11px] font-bold text-slate-300">
                  شماره موبایل
                </label>

                <div
                  className="
                    flex
                    h-12
                    items-center
                    gap-3
                    rounded-xl
                    border
                    border-[#243047]
                    bg-[#162033]
                    px-4
                    text-sm
                    text-slate-400
                  "
                >
                  <Phone size={15} className="text-[#22D3EE]" />

                  <span dir="ltr">{form.phoneNumber}</span>

                  <span
                    className="
                      mr-auto
                      rounded-full
                      border
                      border-[#243047]
                      bg-[#0F1726]
                      px-2.5
                      py-1
                      text-[9px]
                      font-bold
                      text-slate-500
                    "
                  >
                    قابل تغییر نیست
                  </span>
                </div>
              </div>

              {/* Address */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-[11px] font-bold text-slate-300">
                  آدرس
                </label>

                <div className="relative">
                  <MapPin
                    size={15}
                    className="
                      pointer-events-none
                      absolute
                      right-4
                      top-4
                      text-[#22D3EE]
                    "
                  />

                  <textarea
                    value={form.address}
                    onChange={(event) =>
                      handleChange("address", event.target.value)
                    }
                    rows={4}
                    placeholder="آدرس خود را وارد کنید..."
                    className="
                      w-full
                      resize-none
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                      py-3
                      pl-4
                      pr-11
                      text-sm
                      leading-6
                      text-[#F8FAFC]
                      outline-none
                      transition-all
                      duration-200
                      placeholder:text-slate-600
                      focus:border-[#7C3AED]/60
                      focus:ring-2
                      focus:ring-[#7C3AED]/20
                    "
                  />
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                className="
                  mt-5
                  rounded-xl
                  border
                  border-[#EF4444]/25
                  bg-[#EF4444]/10
                  px-4
                  py-3
                  text-[11px]
                  font-medium
                  text-[#EF4444]
                "
              >
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div
                className="
                  mt-5
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-[#22C55E]/25
                  bg-[#22C55E]/10
                  px-4
                  py-3
                  text-[11px]
                  font-bold
                  text-[#22C55E]
                "
              >
                <Check size={14} />
                اطلاعات با موفقیت ذخیره شد.
              </div>
            )}

            {/* Submit */}
            <div className="mt-7 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="
                  flex
                  h-12
                  min-w-36
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-[#7C3AED]
                  to-[#8B5CF6]
                  px-6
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
                {saving ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    در حال ذخیره
                  </>
                ) : (
                  "ذخیره تغییرات"
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

function InputField({
  label,
  value,
  onChange,
  icon,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-[11px] font-bold text-slate-300">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span
            className="
              pointer-events-none
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-[#22D3EE]
            "
          >
            {icon}
          </span>
        )}

        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`
            h-12
            w-full
            rounded-xl
            border
            border-[#243047]
            bg-[#162033]
            text-sm
            text-[#F8FAFC]
            outline-none
            transition-all
            duration-200
            placeholder:text-slate-600
            focus:border-[#7C3AED]/60
            focus:ring-2
            focus:ring-[#7C3AED]/20
            ${icon ? "pr-11 pl-4" : "px-4"}
          `}
        />
      </div>
    </div>
  );
}

function ProfileSkeleton() {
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

      <div className="relative mx-auto max-w-4xl px-5 py-8">
        <div
          className="
            h-20
            animate-pulse
            rounded-2xl
            border
            border-[#243047]
            bg-[#162033]
          "
        />

        <div
          className="
            mt-6
            overflow-hidden
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
          "
        >
          <div
            className="
              h-28
              animate-pulse
              border-b
              border-[#243047]
              bg-[#162033]
            "
          />

          <div className="space-y-5 p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="h-12 animate-pulse rounded-xl bg-[#162033]" />
              <div className="h-12 animate-pulse rounded-xl bg-[#162033]" />
            </div>

            <div className="h-12 animate-pulse rounded-xl bg-[#162033]" />
            <div className="h-32 animate-pulse rounded-xl bg-[#162033]" />
          </div>
        </div>
      </div>
    </main>
  );
}