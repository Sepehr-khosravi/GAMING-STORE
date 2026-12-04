import Link from "next/link";
import { Gamepad2, Sparkles } from "lucide-react";

export default function FooterBrand() {
  return (
    <div className="max-w-sm">
      <Link
        href="/"
        className="group inline-flex items-center gap-3"
      >
        <span
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-gradient-to-br
            from-[#7C3AED]
            to-[#22D3EE]
            shadow-[0_0_25px_rgba(124,58,237,0.15)]
            transition-all
            duration-300
            group-hover:scale-105
            group-hover:shadow-[0_0_30px_rgba(124,58,237,0.25)]
          "
        >
          <Gamepad2
            className="h-5 w-5 text-white"
            strokeWidth={1.8}
          />
        </span>

        <span
          className="
            text-xl
            font-extrabold
            tracking-tight
            text-white
            transition-colors
            duration-200
            group-hover:text-[#E9D5FF]
          "
        >
          GAMING STORE
        </span>
      </Link>

      <div className="mt-5 flex items-center gap-2">
        <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />

        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
          Gaming Store
        </span>
      </div>

      <p className="mt-3 text-xs leading-7 text-slate-500 sm:text-sm">
        تجربه‌ای مدرن و حرفه‌ای برای خرید بازی و
        محصولات دیجیتال. بازی مورد علاقه‌ات را
        پیدا کن و وارد دنیای جدیدی شو.
      </p>
    </div>
  );
}
