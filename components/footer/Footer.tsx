import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterSocials from "./FooterSocials";

const shopLinks = [
  {
    label: "محصولات",
    href: "/products",
    id: 1,
  },
  {
    label: "دسته‌بندی‌ها",
    href: "/products",
    id: 2,
  },
  {
    label: "محصولات جدید",
    href: "/products?sort=newest",
    id: 3,
  },
];

const accountLinks = [
  {
    label: "حساب کاربری",
    href: "/dashboard",
    id: 4,
  },
  {
    label: "سفارش‌های من",
    href: "/dashboard/orders",
    id: 5,
  },
  {
    label: "سبد خرید",
    href: "/cart",
    id: 6,
  },
];

const companyLinks = [
  {
    label: "درباره ما",
    href: "/about",
    id: 7,
  },
  {
    label: "تماس با ما",
    href: "/contact",
    id: 8,
  },
];

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="
        relative
        overflow-hidden
        border-t
        border-[#243047]
        bg-[#050914]
      "
    >
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[320px] w-[320px] rounded-full bg-[#7C3AED]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[300px] w-[300px] rounded-full bg-[#22D3EE]/[0.035] blur-[120px]" />

      {/* Decorative Grid */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.025]
          [background-image:linear-gradient(#94A3B8_1px,transparent_1px),linear-gradient(90deg,#94A3B8_1px,transparent_1px)]
          [background-size:40px_40px]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div
          className="
            grid
            gap-10
            py-12
            sm:grid-cols-2
            md:gap-12
            lg:grid-cols-[2fr_1fr_1fr_1fr]
            lg:gap-10
            lg:py-14
          "
        >
          <FooterBrand />

          <FooterLinks
            title="فروشگاه"
            links={shopLinks}
          />

          <FooterLinks
            title="حساب کاربری"
            links={accountLinks}
          />

          <div className="flex flex-col gap-9">
            <FooterLinks
              title="درباره ما"
              links={companyLinks}
            />

            <FooterSocials />
          </div>
        </div>

        {/* Bottom */}
        <div
          className="
            flex
            min-h-[110px]
            flex-col
            justify-center
            gap-4
            border-t
            border-[#243047]/70
            py-6
            sm:min-h-0
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p className="text-[11px] font-medium text-slate-600 sm:text-xs">
            © {new Date().getFullYear()} NAME
            <span className="mx-2 text-slate-700">•</span>
            تمامی حقوق محفوظ است.
          </p>

          <div className="flex items-center gap-5">
            <a
              href="#"
              className="
                text-[11px]
                font-medium
                text-slate-600
                transition-colors
                duration-200
                hover:text-[#A78BFA]
                sm:text-xs
              "
            >
              حریم خصوصی
            </a>

            <span className="h-3 w-px bg-[#243047]" />

            <a
              href="#"
              className="
                text-[11px]
                font-medium
                text-slate-600
                transition-colors
                duration-200
                hover:text-[#22D3EE]
                sm:text-xs
              "
            >
              قوانین و مقررات
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
