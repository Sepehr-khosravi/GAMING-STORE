import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="
        group
        flex
        items-center
        gap-2.5
        shrink-0
      "
    >
      {/* Logo Mark */}
      <div
        className="
          relative
          flex
          h-9 w-9
          items-center
          justify-center
          overflow-hidden
          rounded-xl
          bg-gradient-to-br
          from-[#7C3AED]
          to-[#22D3EE]
          text-white
          shadow-[0_0_18px_rgba(124,58,237,0.2)]
          transition-all
          duration-300
          group-hover:rotate-[-5deg]
          group-hover:scale-105
          group-hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
        "
      >
        <span className="relative z-10 text-sm font-extrabold">
          GS
        </span>

        {/* Subtle shine */}
        <span
          className="
            absolute
            -left-5
            top-0
            h-full
            w-4
            rotate-[20deg]
            bg-white/20
            blur-sm
            transition-all
            duration-500
            group-hover:left-[120%]
          "
        />
      </div>

      {/* Brand Name */}
      <span
        className="
          text-lg
          font-extrabold
          tracking-tight
          text-white
          transition-colors
          duration-200
          group-hover:text-[#C4B5FD]
        "
      >
        GAMING STORE
      </span>
    </Link>
  );
}