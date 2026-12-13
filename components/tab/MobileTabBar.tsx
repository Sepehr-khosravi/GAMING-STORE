
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Package, Search } from "lucide-react";

const tabs = [
  { title: "خانه", href: "/", icon: Home },
  { title: "محصولات", href: "/products", icon: Package },
  { title: "جستجو", href: "/search", icon: Search },
  { title: "پروفایل", href: "/dashboard", icon: User },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      dir="rtl"
      aria-label="ناوبری اصلی موبایل"
      className="
        fixed inset-x-2 bottom-2 z-[100]
        mx-auto w-auto max-w-md
        overflow-hidden
        rounded-2xl
        border border-[#243047]
        bg-[#0F1726]/95
        shadow-[0_8px_30px_rgba(0,0,0,0.35)]
        backdrop-blur-xl
        lg:hidden
        min-[380px]:inset-x-3
        min-[380px]:bottom-3
      "
    >
      <div
        className="
          flex h-[62px] w-full items-center
          justify-around gap-1 px-1.5
          min-[380px]:h-[68px]
          min-[380px]:gap-2
          min-[380px]:px-2
        "
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;

          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname === tab.href ||
                pathname.startsWith(`${tab.href}/`);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`
                group relative isolate
                flex h-[54px] min-w-0 flex-1
                flex-col items-center justify-center
                gap-1 rounded-xl
                px-1 py-1.5
                text-[9px] font-semibold
                transition-colors duration-200
                min-[380px]:h-[60px]
                min-[380px]:gap-1.5
                min-[380px]:text-[10px]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-inset
                focus-visible:ring-[#A78BFA]

                ${
                  active
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-200"
                }
              `}
            >
              {/* Background */}
              <span
                className={`
                  absolute inset-x-1 top-1/2
                  -z-10 h-10 -translate-y-1/2
                  rounded-xl
                  transition-all duration-200
                  min-[380px]:inset-x-2

                  ${
                    active
                      ? "scale-100 bg-[#7C3AED]/15 opacity-100"
                      : "scale-95 bg-transparent opacity-0 group-hover:scale-100 group-hover:bg-[#162033] group-hover:opacity-100"
                  }
                `}
              />

              {/* Icon */}
              <Icon
                size={18}
                strokeWidth={active ? 2.4 : 1.8}
                className={`
                  shrink-0 transition-all duration-200
                  min-[380px]:h-5 min-[380px]:w-5
                  ${
                    active
                      ? "text-[#A78BFA] drop-shadow-[0_0_8px_rgba(124,58,237,0.45)]"
                      : "text-current"
                  }
                `}
              />

              {/* Label */}
              <span className="max-w-full truncate leading-none">
                {tab.title}
              </span>

              {/* Active indicator */}
              <span
                className={`
                  absolute bottom-1
                  h-0.5 rounded-full
                  bg-[#22D3EE]
                  transition-all duration-200
                  ${
                    active
                      ? "w-5 opacity-100"
                      : "w-0 opacity-0"
                  }
                `}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
