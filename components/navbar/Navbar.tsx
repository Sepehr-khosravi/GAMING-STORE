
"use client";

import { useState } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import UserMenu from "./UserMenu";
import { Menu, X } from "lucide-react";
import { SearchBarWrapper } from "./SearchBarWrapper";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-2 z-[100] w-full px-2 min-[380px]:px-3 sm:top-3 sm:px-4">
      <div
        className="
          relative mx-auto max-w-7xl
          overflow-hidden
          rounded-2xl
          border border-[#243047]
          bg-[#0F1726]/90
          shadow-[0_8px_30px_rgba(0,0,0,0.25)]
          backdrop-blur-xl
        "
      >
        {/* Main Navbar */}
        <div
          className="
            flex h-[64px] w-full
            flex-row
            items-center justify-between
            gap-2 px-3
            sm:h-[68px] sm:px-5
            lg:px-6
            xl:flex-row
          "
        >
          {/* Logo */}
          <div className="min-w-0 shrink">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden min-w-0 xl:block">
            <NavLinks />
          </div>

          {/* Desktop Right Section */}
          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <SearchBarWrapper />
            <UserMenu />
          </div>

          {/* Mobile Actions */}
          <div className="flex shrink-0 flex-row items-center gap-1.5 min-[380px]:gap-2 xl:hidden">
            <SearchBarWrapper mobile />

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={isOpen}
              aria-controls="mobile-navbar-menu"
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl
                border border-[#243047]
                bg-[#162033]
                text-slate-200
                transition-all duration-200
                hover:border-[#7C3AED]/60
                hover:bg-[#1C2940]
                hover:text-white
                active:scale-95
                focus:outline-none
                focus:ring-2
                focus:ring-[#7C3AED]/40
              "
            >
              {isOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-navbar-menu"
          aria-hidden={!isOpen}
          className={`
            overflow-hidden
            transition-all duration-300 ease-out
            xl:hidden
            ${
              isOpen
                ? "max-h-[32rem] opacity-100"
                : "pointer-events-none max-h-0 opacity-0"
            }
          `}
        >
          <div className="border-t border-[#243047] px-3 pb-5 pt-4 min-[380px]:px-4 sm:px-5">
            {/* Navigation */}
            <NavLinks mobile />

            {/* User Menu */}
            <div className="mt-5 border-t border-[#243047] pt-4">
              <UserMenu mobile />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
