import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        bg-[#080D18]
        px-5
        py-16
      "
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -top-40
          right-0
          h-96
          w-96
          rounded-full
          bg-[#7C3AED]/[0.05]
          blur-[120px]
        "
      />

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          h-96
          w-96
          rounded-full
          bg-[#22D3EE]/[0.03]
          blur-[130px]
        "
      />

      <section className="relative w-full max-w-2xl text-center">
        {/* 404 */}
        <div className="relative mx-auto mb-8 w-fit">
          <span
            className="
              select-none
              bg-gradient-to-b
              from-[#7C3AED]/[0.14]
              to-[#22D3EE]/[0.06]
              bg-clip-text
              text-[clamp(7rem,25vw,13rem)]
              font-black
              leading-none
              tracking-tighter
              text-transparent
            "
          >
            404
          </span>

          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="
                rounded-xl
                border
                border-[#7C3AED]/40
                bg-gradient-to-r
                from-[#7C3AED]
                to-[#8B5CF6]
                px-5
                py-3
                shadow-[0_0_35px_rgba(124,58,237,0.35)]
              "
            >
              <span
                className="
                  text-[11px]
                  font-bold
                  tracking-[0.25em]
                  text-[#F8FAFC]
                "
              >
                PAGE NOT FOUND
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-lg">
          <div className="mb-4 flex justify-center">
            <span
              className="
                h-[3px]
                w-8
                rounded-full
                bg-gradient-to-r
                from-[#7C3AED]
                to-[#22D3EE]
              "
            />
          </div>

          <h1
            className="
              text-2xl
              font-extrabold
              tracking-tight
              text-[#F8FAFC]
              sm:text-3xl
            "
          >
            این صفحه پیدا نشد
          </h1>

          <p
            className="
              mt-4
              text-xs
              leading-7
              text-slate-400
              sm:text-sm
            "
          >
            به نظر می‌رسه صفحه‌ای که دنبالشی وجود نداره،
            حذف شده یا آدرس اون اشتباه وارد شده.
          </p>
        </div>

        {/* Actions */}
        <div
          className="
            mt-8
            flex
            flex-col
            items-stretch
            justify-center
            gap-3
            sm:flex-row
            sm:items-center
          "
        >
          <Link
            href="/"
            className="
              group
              flex
              h-12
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
              hover:-translate-y-0.5
              hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
              focus:outline-none
              focus:ring-2
              focus:ring-[#7C3AED]/50
              focus:ring-offset-2
              focus:ring-offset-[#080D18]
              active:scale-[0.98]
            "
          >
            <Home size={15} />

            <span>بازگشت به خانه</span>
          </Link>

          <Link
            href="/search"
            className="
              group
              flex
              h-12
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-[#243047]
              bg-[#162033]
              px-6
              text-[11px]
              font-bold
              text-slate-300
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:border-[#7C3AED]/50
              hover:text-[#F8FAFC]
              focus:outline-none
              focus:ring-2
              focus:ring-[#7C3AED]/40
              focus:ring-offset-2
              focus:ring-offset-[#080D18]
              active:scale-[0.98]
            "
          >
            <Search size={15} />

            <span>جستجوی بازی‌ها</span>

            <ArrowLeft
              size={14}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </Link>
        </div>

        {/* Bottom hint */}
        <div className="mt-12">
          <div className="mx-auto h-px w-16 bg-[#243047]" />

          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">
            GameShop
          </p>
        </div>
      </section>
    </main>
  );
}