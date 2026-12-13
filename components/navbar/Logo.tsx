
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Gaming Store - صفحه اصلی"
      className="
        group flex min-w-0 shrink items-center
        gap-2
        sm:gap-2.5
      "
    >
      {/* Logo Mark */}
      <div
        className="
          relative flex h-8 w-8 shrink-0
          items-center justify-center
          overflow-hidden rounded-xl
          bg-gradient-to-br
          from-[#7C3AED] to-[#22D3EE]
          text-white
          shadow-[0_0_18px_rgba(124,58,237,0.2)]
          transition-all duration-300
          group-hover:rotate-[-5deg]
          group-hover:scale-105
          group-hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
          sm:h-9 sm:w-9
        "
      >
        <span className="relative z-10 text-xs font-extrabold sm:text-sm">
          GS
        </span>

        {/* Subtle shine */}
        <span
          className="
            absolute -left-5 top-0
            h-full w-4 rotate-[20deg]
            bg-white/20 blur-sm
            transition-all duration-500
            group-hover:left-[120%]
          "
        />
      </div>

      {/* Brand Name */}
      <span
        className="
          hidden min-w-0 whitespace-nowrap
          text-sm font-extrabold tracking-tight
          text-white
          transition-colors duration-200
          group-hover:text-[#C4B5FD]
          min-[420px]:inline
          sm:text-lg
        "
      >
        GAMING STORE
      </span>
    </Link>
  );
}
