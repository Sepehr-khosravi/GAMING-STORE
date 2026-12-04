"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  Package,
  Search,
} from "lucide-react";

const tabs = [
  {
    title: "خانه",
    href: "/",
    icon: Home,
  },
  {
    title: "محصولات",
    href: "/products",
    icon: Package,
  },
  {
    title: "جستجو",
    href: "/search",
    icon: Search,
  },
  {
    title: "پروفایل",
    href: "/dashboard",
    icon: User,
  },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      dir="rtl"
      className="
        fixed
        bottom-3
        left-3
        right-3
        z-[100]
        lg:hidden

        overflow-hidden
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]/95
        shadow-[0_8px_30px_rgba(0,0,0,0.35)]
        backdrop-blur-xl
      "
    >
      <div className="mx-auto flex h-[68px] max-w-md items-center justify-around px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`
                group
                relative
                flex
                min-w-[64px]
                flex-1
                flex-col
                items-center
                justify-center
                gap-1
                rounded-xl
                py-2
                text-[10px]
                font-semibold
                transition-all
                duration-200

                ${
                  active
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-200"
                }
              `}
            >
              {/* Active background */}
              <span
                className={`
                  absolute
                  inset-x-2
                  top-1/2
                  -z-0
                  h-10
                  -translate-y-1/2
                  rounded-xl
                  transition-all
                  duration-200

                  ${
                    active
                      ? "bg-[#7C3AED]/15 opacity-100"
                      : "bg-transparent opacity-0 group-hover:bg-[#162033] group-hover:opacity-100"
                  }
                `}
              />

              {/* Icon */}
              <span
                className={`
                  relative
                  z-10
                  flex
                  items-center
                  justify-center
                  transition-all
                  duration-200

                  ${
                    active
                      ? "text-[#A78BFA] drop-shadow-[0_0_8px_rgba(124,58,237,0.45)]"
                      : "text-current"
                  }
                `}
              >
                <Icon
                  size={20}
                  strokeWidth={active ? 2.4 : 1.8}
                />
              </span>

              {/* Label */}
              <span className="relative z-10">
                {tab.title}
              </span>

              {/* Active indicator */}
              <span
                className={`
                  absolute
                  bottom-1
                  h-0.5
                  rounded-full
                  bg-[#22D3EE]
                  transition-all
                  duration-200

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