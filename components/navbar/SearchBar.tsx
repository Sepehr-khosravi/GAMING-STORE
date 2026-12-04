"use client";

import { Search } from "lucide-react";
import {
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  useRouter,
  useSearchParams,
} from "next/navigation";

type SearchBarProps = {
  mobile?: boolean;
};

export default function SearchBar({
  mobile = false,
}: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const inputRef = useRef<HTMLInputElement>(null);

  const currentQuery = searchParams.get("q") || "";

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState(currentQuery);

  useEffect(() => {
    setQuery(currentQuery);
  }, [currentQuery]);

  useEffect(() => {
    if (!mobile || !isOpen) return;

    const timeout = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    return () => clearTimeout(timeout);
  }, [isOpen, mobile]);

  const handleSearch = () => {
    const value = query.trim();

    if (!value) {
      return;
    }

    router.push(`/search?q=${encodeURIComponent(value)}`);

    if (mobile) {
      setIsOpen(false);
    }
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    handleSearch();
  };

  const openSearch = () => {
    setIsOpen(true);

    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  /*
   * =========================
   * MOBILE
   * =========================
   */

  if (mobile) {
    return (
      <form
        onSubmit={handleSubmit}
        className={`
          relative
          flex
          h-10
          items-center
          overflow-hidden
          rounded-xl
          border
          border-[#243047]
          bg-[#162033]
          shadow-sm
          transition-[width,border-color,background-color]
          duration-300
          ease-out

          ${
            !isOpen
              ? "w-10"
              : "w-[min(12rem,calc(100vw-7rem))]"
          }

          ${
            isOpen
              ? "border-[#7C3AED]/50 bg-[#0F1726]"
              : "hover:border-[#7C3AED]/40 hover:bg-[#1C2940]"
          }
        `}
      >
        <button
          type="button"
          onClick={openSearch}
          aria-label="باز کردن جستجو"
          className="
            absolute
            left-0
            top-0
            z-20
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            text-slate-300
            transition-all
            duration-200
            hover:text-white
            focus:outline-none
            active:scale-95
          "
        >
          <Search size={17} />
        </button>

        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="جستجوی بازی..."
          autoComplete="off"
          className={`
            h-full
            w-full
            min-w-0
            border-0
            bg-transparent
            pl-10
            pr-3
            text-xs
            font-medium
            text-slate-100
            outline-none
            ring-0
            placeholder:text-slate-500
            focus:border-0
            focus:outline-none
            focus:ring-0

            ${
              !isOpen
                ? "pointer-events-none opacity-0"
                : "opacity-100"
            }
          `}
        />
      </form>
    );
  }

  /*
   * =========================
   * DESKTOP
   * =========================
   */

  return (
    <form
      onSubmit={handleSubmit}
      className="relative w-48 xl:w-56"
    >
      <Search
        size={17}
        className="
          pointer-events-none
          absolute
          left-3
          top-1/2
          -translate-y-1/2
          text-slate-500
          transition-colors
          duration-200
        "
      />

      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="جستجوی بازی..."
        autoComplete="off"
        className="
          h-10
          w-full
          rounded-xl
          border
          border-[#243047]
          bg-[#162033]
          pl-10
          pr-4
          text-sm
          font-medium
          text-slate-100
          outline-none
          ring-0
          transition-all
          duration-200
          placeholder:text-slate-500

          hover:border-[#33415B]
          hover:bg-[#1C2940]

          focus:border-[#7C3AED]/60
          focus:bg-[#0F1726]
          focus:shadow-[0_0_0_3px_rgba(124,58,237,0.08)]

          focus:outline-none
          focus:ring-0
        "
      />
    </form>
  );
}