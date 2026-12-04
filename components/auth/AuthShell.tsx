import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Gamepad2 } from "lucide-react";

type AuthShellProps = {
  children: ReactNode;
  title: string;
  description: string;
};

export default function AuthShell({
  children,
  title,
  description,
}: AuthShellProps) {
  return (
    <main
      className="
        relative
        flex
        min-h-[calc(100svh-64px)]
        w-full
        flex-1
        bg-[#080D18]
      "
    >
      {/* Desktop background glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          hidden
          overflow-hidden
          lg:block
        "
      >
        <div
          className="
            absolute
            -right-40
            -top-40
            h-[420px]
            w-[420px]
            rounded-full
            bg-[#7C3AED]/[0.05]
            blur-[110px]
          "
        />

        <div
          className="
            absolute
            -bottom-40
            -left-40
            h-[420px]
            w-[420px]
            rounded-full
            bg-[#22D3EE]/[0.03]
            blur-[120px]
          "
        />
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col">
        {/* Mobile back button */}
        <div className="flex px-4 pt-4 lg:hidden">
          <Link
            href="/"
            className="
              inline-flex
              h-10
              items-center
              gap-2
              rounded-xl
              border
              border-[#243047]
              bg-[#162033]
              px-3.5
              text-[11px]
              font-bold
              text-slate-300
              transition-all
              duration-200
              hover:border-[#7C3AED]/50
              hover:text-[#F8FAFC]
              active:scale-[0.97]
            "
          >
            <ArrowRight size={14} />

            <span>بازگشت</span>
          </Link>
        </div>

        {/* Content */}
        <div className="flex flex-1 items-center justify-center lg:px-8 lg:py-16">
          {/* 
            MOBILE:
            - full width
            - no max-width
            - no padding
            - no card styling

            DESKTOP:
            - max-width
            - card
            - rounded
            - shadow
            - border
          */}
          <section
            className="
              flex
              w-full
              flex-1
              flex-col
              justify-center
              bg-[#080D18]
              px-5
              py-8

              sm:px-8

              lg:flex-none
              lg:max-w-[440px]
              lg:rounded-2xl
              lg:border
              lg:border-[#243047]
              lg:bg-[#0F1726]
              lg:px-8
              lg:py-8
              lg:shadow-[0_20px_60px_-25px_rgba(0,0,0,0.5),0_0_45px_rgba(124,58,237,0.08)]
            "
          >
            {/* Desktop logo */}
            <div className="mb-7 hidden text-center lg:block">
              <Link
                href="/"
                className="
                  inline-flex
                  items-center
                  gap-2
                  text-xl
                  font-extrabold
                  tracking-tight
                  text-[#F8FAFC]
                  transition-opacity
                  duration-200
                  hover:opacity-80
                "
              >
                <span
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-xl
                    bg-gradient-to-br
                    from-[#7C3AED]
                    to-[#22D3EE]
                    text-white
                  "
                >
                  <Gamepad2 size={18} />
                </span>

                <span>GameShop</span>
              </Link>
            </div>

            {/* Header */}
            <div className="mb-8 text-center">
              <div className="mb-3 flex justify-center">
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
                  sm:text-[28px]
                "
              >
                {title}
              </h1>

              <p
                className="
                  mx-auto
                  mt-3
                  max-w-sm
                  text-xs
                  leading-6
                  text-slate-400
                  sm:text-sm
                "
              >
                {description}
              </p>
            </div>

            {children}
          </section>
        </div>
      </div>
    </main>
  );
}