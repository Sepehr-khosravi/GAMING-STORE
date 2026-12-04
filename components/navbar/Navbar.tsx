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
    <header className="sticky top-3 z-[100] w-full px-3 sm:px-4">
      <div
        className="
          mx-auto max-w-7xl
          overflow-hidden
          rounded-2xl
          border border-[#243047]
          bg-[#0F1726]/90
          shadow-[0_8px_30px_rgba(0,0,0,0.25)]
          backdrop-blur-xl
        "
      >
        {/* Main Navbar */}
        <div className="flex h-[68px] items-center justify-between px-4 sm:px-5 lg:px-6">

          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <NavLinks />
          </div>

          {/* Desktop Right Section */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <SearchBarWrapper />
            <UserMenu />
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">

            {/* Search */}
            <SearchBarWrapper mobile />

            {/* Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={isOpen}
              className="
                flex h-10 w-10 items-center justify-center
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
          className={`
            overflow-hidden
            transition-all duration-300 ease-out
            lg:hidden
            ${
              isOpen
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0"
            }
          `}
        >
          <div className="border-t border-[#243047] px-4 pb-5 pt-4 sm:px-5">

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
