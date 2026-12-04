import Link from "next/link";
import { Gamepad2, ShoppingCart } from "lucide-react";

export default function CartSection() {
  return (
    <div
      className="
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        p-6
        sm:p-8
      "
    >
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div
          className="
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
          <ShoppingCart size={24} />
        </div>

        <h3 className="mt-5 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
          سبد خرید
        </h3>

        <p className="mt-2 max-w-sm text-[11px] leading-6 text-slate-400">
          بازی‌ها، اکانت‌ها و محصولات دیجیتالی که انتخاب کرده‌اید
          پس از اتصال سرویس سبد خرید در این قسمت نمایش داده می‌شوند.
        </p>

        <Link
          href="/products"
          className="
            mt-5
            flex
            h-11
            items-center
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
            active:scale-[0.98]
          "
        >
          <Gamepad2 size={14} />
          رفتن به فروشگاه
        </Link>
      </div>
    </div>
  );
}