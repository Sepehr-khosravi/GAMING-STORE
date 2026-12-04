import Link from "next/link";

const links = [
  { name: "خانه", href: "/" },
  { name: "محصولات", href: "/products" },
  { name: "درباره ما", href: "/about" },
  { name: "تماس با ما", href: "/contact" },
];

type NavLinksProps = {
  mobile?: boolean;
};

export default function NavLinks({
  mobile = false,
}: NavLinksProps) {
  if (mobile) {
    return (
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="
              group
              flex items-center
              rounded-xl
              px-3 py-3
              text-sm font-medium
              text-slate-300
              transition-all duration-200
              hover:bg-[#162033]
              hover:text-white
              active:scale-[0.99]
            "
          >
            <span className="transition-transform duration-200 group-hover:translate-x-[-2px]">
              {link.name}
            </span>
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav className="flex items-center gap-1">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="
            group
            relative
            rounded-lg
            px-3 py-2
            text-sm font-medium
            text-slate-300
            transition-all duration-200
            hover:bg-[#162033]
            hover:text-white
            focus:outline-none
            focus:ring-2
            focus:ring-[#7C3AED]/30
          "
        >
          {link.name}

          {/* Hover indicator */}
          <span
            className="
              absolute
              bottom-1
              left-1/2
              h-0.5
              w-0
              -translate-x-1/2
              rounded-full
              bg-[#22D3EE]
              opacity-0
              transition-all duration-200
              group-hover:w-3/5
              group-hover:opacity-100
            "
          />
        </Link>
      ))}
    </nav>
  );
}