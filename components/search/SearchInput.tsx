"use client";

import { FormEvent, useEffect, useState } from "react";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type SearchInputProps = {
  mobile?: boolean;
};

export default function SearchInput({ mobile = false }: SearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = query.trim();

    if (!value) {
      return;
    }

    router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();

      const value = query.trim();

      if (!value) {
        return;
      }

      router.push(`/search?q=${encodeURIComponent(value)}`);
    }
  };

  const clearSearch = () => {
    setQuery("");

    if (pathname === "/search") {
      router.push("/search");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`group relative ${mobile ? "w-full" : "w-full max-w-sm"}`}
    >
      <Search
        size={17}
        className="
          pointer-events-none
          absolute
          right-4
          top-1/2
          z-10
          -translate-y-1/2
          text-slate-500
          transition-colors
          duration-300
          group-focus-within:text-[#22D3EE]
        "
      />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="جستجوی بازی، اکانت، گیفت‌کارت..."
        autoComplete="off"
        aria-label="جستجو"
        className="
          h-11
          w-full
          rounded-xl
          border
          border-[#243047]
          bg-[#162033]
          px-11
          text-sm
          font-medium
          text-[#F8FAFC]
          outline-none
          transition-all
          duration-300
          placeholder:text-slate-500
          hover:border-[#7C3AED]/40
          focus:border-[#7C3AED]/60
          focus:bg-[#162033]
          focus:ring-2
          focus:ring-[#7C3AED]/20
        "
      />

      {query && (
        <button
          type="button"
          onClick={clearSearch}
          aria-label="پاک کردن جستجو"
          className="
            absolute
            left-2.5
            top-1/2
            z-10
            flex
            h-7
            w-7
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            text-slate-500
            transition-all
            duration-200
            hover:bg-[#7C3AED]/15
            hover:text-[#F8FAFC]
            active:scale-90
          "
        >
          <X size={14} />
        </button>
      )}
    </form>
  );
}