import Link from "next/link";
import { ArrowLeft, ReceiptText } from "lucide-react";

type Product = {
  price: number | string;
  offer?: number | string | null;
};

type CartItem = {
  quantity: number;
  product: Product;
};

type Props = {
  items: CartItem[];
};

function formatPrice(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

export default function CartSummary({ items }: Props) {
  // قیمت کل بدون تخفیف
  const originalTotal = items.reduce((total, item) => {
    const price = Number(item.product.price) || 0;
    return total + price * item.quantity;
  }, 0);

  // قیمت کل با تخفیف درصدی (فرمول صحیح)
  const finalTotal = items.reduce((total, item) => {
    const price = Number(item.product.price) || 0;
    const offer = Number(item.product.offer) || 0;

    const discountAmount =
      offer > 0 && offer <= 100 ? (price * offer) / 100 : 0;
    const finalPrice = price - discountAmount;

    return total + finalPrice * item.quantity;
  }, 0);

  // مبلغ کل تخفیف
  const discount = originalTotal - finalTotal;

  return (
    <aside
      className="
        sticky
        top-6
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        p-5
        sm:p-6
      "
    >
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-[#7C3AED]/30
              bg-[#7C3AED]/10
              text-[#7C3AED]
            "
          >
            <ReceiptText size={18} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span
                className="
                  h-3
                  w-[3px]
                  rounded-full
                  bg-gradient-to-b                  from-[#7C3AED]
                  to-[#22D3EE]
                "
              />

              <span
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-[#22D3EE]
                "
              >
                Summary
              </span>
            </div>

            <h2 className="mt-1 text-base font-extrabold tracking-tight text-[#F8FAFC]">
              خلاصه سفارش
            </h2>
          </div>
        </div>
      </div>

      <div className="space-y-4 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">قیمت محصولات</span>

          <span className="font-bold tracking-tight text-[#F8FAFC]">
            {formatPrice(originalTotal)} تومان
          </span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-slate-400">تخفیف</span>

            <span className="font-bold tracking-tight text-[#22C55E]">
              − {formatPrice(discount)} تومان
            </span>
          </div>
        )}
      </div>

      <div className="my-6 h-px bg-[#243047]" />

      <div className="flex items-end justify-between">
        <span className="text-xs font-bold text-slate-300">
          مبلغ نهایی
        </span>

        <div className="text-left">
          <p className="text-xl font-extrabold tracking-tight text-[#F8FAFC]">
            {formatPrice(finalTotal)}
          </p>

          <p className="mt-1 text-[9px] text-slate-500">تومان</p>
        </div>
      </div>

      <Link
        href="/checkout"
        className="
          mt-7
          flex
          h-12
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-gradient-to-r
          from-[#7C3AED]
          to-[#8B5CF6]
          text-[11px]
          font-bold
          text-[#F8FAFC]
          transition-all
          duration-200
          hover:-translate-y-0.5
          hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
          active:scale-[0.99]
        "
      >
        ادامه و ثبت سفارش
        <ArrowLeft size={14} />
      </Link>

      <Link
        href="/products"
        className="
          mt-3
          flex
          h-11
          items-center
          justify-center
          rounded-xl
          border
          border-[#243047]
          bg-[#162033]
          text-[11px]
          font-bold
          text-slate-300
          transition-all
          duration-200
          hover:border-[#7C3AED]/50
          hover:text-[#F8FAFC]
          active:scale-[0.99]
        "
      >
        ادامه خرید
      </Link>
    </aside>
  );
}