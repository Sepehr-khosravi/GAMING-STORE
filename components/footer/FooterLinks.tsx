import Link from "next/link";
import { ChevronLeft } from "lucide-react";

type FooterLinkGroupProps = {
  title: string;
  links: {
    label: string;
    href: string;
    id: number;
  }[];
};

export default function FooterLinks({
  title,
  links,
}: FooterLinkGroupProps) {
  return (
    <div>
      <h3 className="text-sm font-extrabold text-white">
        {title}
      </h3>

      <div className="mt-2 h-0.5 w-6 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#22D3EE]" />

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.id}>
            <Link
              href={link.href}
              className="
                group
                flex
                items-center
                gap-1
                text-xs
                font-medium
                text-slate-500
                transition-all
                duration-200
                hover:translate-x-[-3px]
                hover:text-white
                sm:text-sm
              "
            >
              <ChevronLeft
                className="
                  h-3
                  w-3
                  text-slate-700
                  opacity-0
                  transition-all
                  duration-200
                  group-hover:translate-x-[-2px]
                  group-hover:text-[#22D3EE]
                  group-hover:opacity-100
                "
              />

              <span>{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
