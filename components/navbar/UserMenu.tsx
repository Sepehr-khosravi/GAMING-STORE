import Link from "next/link";
import { UserRound } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

type UserMenuProps = {
  mobile?: boolean;
};

export default function UserMenu({
  mobile = false,
}: UserMenuProps) {
  const {
    user,
    isAuthenticated,
    isLoading,
  } = useAuth();

  /*
   * Loading
   */
  if (isLoading) {
    return mobile ? (
      <div className="h-11 w-full animate-pulse rounded-xl bg-[#162033]" />
    ) : (
      <div className="h-10 w-24 animate-pulse rounded-xl bg-[#162033]" />
    );
  }

  /*
   * Authenticated user
   */
  if (isAuthenticated && user) {
    return (
      <Link
        href="/dashboard"
        className={
          mobile
            ? `
              group
              flex items-center gap-3
              rounded-xl
              border border-transparent
              p-2
              transition-all duration-200
              hover:border-[#243047]
              hover:bg-[#162033]
            `
            : `
              group
              flex items-center gap-3
              rounded-xl
              border border-transparent
              px-2 py-1.5
              transition-all duration-200
              hover:border-[#243047]
              hover:bg-[#162033]
            `
        }
      >
        {/* Avatar */}
        <div
          className="
            flex
            h-9 w-9
            shrink-0
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-[#7C3AED]
            to-[#22D3EE]
            text-sm
            font-bold
            text-white
            shadow-[0_0_15px_rgba(124,58,237,0.2)]
            transition-transform
            duration-300
            group-hover:scale-105
          "
        >
          {user.firstName?.charAt(0)?.toUpperCase() || "U"}
        </div>

        {/* User info */}
        <div className="min-w-0 text-right">
          <p className="truncate text-xs font-bold text-slate-100">
            {user.firstName || "کاربر"}
          </p>

          <p className="mt-0.5 text-[10px] text-slate-500">
            حساب کاربری
          </p>
        </div>
      </Link>
    );
  }

  /*
   * Guest - Mobile
   */
  if (mobile) {
    return (
      <div className="flex w-full gap-2">
        <Link
          href="/login"
          className="
            flex h-11 flex-1
            items-center justify-center
            rounded-xl
            border border-[#243047]
            bg-[#162033]
            text-sm font-medium
            text-slate-200
            transition-all duration-200
            hover:border-[#33415B]
            hover:bg-[#1C2940]
            hover:text-white
            active:scale-[0.98]
          "
        >
          ورود
        </Link>

        <Link
          href="/register"
          className="
            flex h-11 flex-1
            items-center justify-center
            gap-2
            rounded-xl
            bg-[#7C3AED]
            text-sm font-medium
            text-white
            shadow-[0_6px_20px_rgba(124,58,237,0.2)]
            transition-all duration-200
            hover:bg-[#8B5CF6]
            hover:shadow-[0_8px_25px_rgba(124,58,237,0.3)]
            active:scale-[0.98]
          "
        >
          <UserRound size={16} />
          ثبت‌نام
        </Link>
      </div>
    );
  }

  /*
   * Guest - Desktop
   */
  return (
    <div className="flex items-center gap-1.5">
      <Link
        href="/login"
        className="
          rounded-xl
          px-3 py-2
          text-sm font-medium
          text-slate-300
          transition-all duration-200
          hover:bg-[#162033]
          hover:text-white
          focus:outline-none
        "
      >
        ورود
      </Link>

      <Link
        href="/register"
        className="
          flex h-10
          items-center
          gap-2
          rounded-xl
          bg-[#7C3AED]
          px-4
          text-sm font-medium
          text-white
          shadow-[0_5px_18px_rgba(124,58,237,0.18)]
          transition-all duration-300
          hover:bg-[#8B5CF6]
          hover:shadow-[0_7px_22px_rgba(124,58,237,0.3)]
          active:scale-[0.97]
          focus:outline-none
          focus:ring-2
          focus:ring-[#7C3AED]/30
        "
      >
        <UserRound size={16} />
        ثبت‌نام
      </Link>
    </div>
  );
}