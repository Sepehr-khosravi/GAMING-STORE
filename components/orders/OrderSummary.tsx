import { ReceiptText } from "lucide-react";

import type { OrderItem } from "@/app/dashboard/orders/[id]/page";

type Props = {
  totalPrice: number | string;
  items: OrderItem[];
  formatPrice: (value: number | string) => string;
};

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export default function OrderSummary({
  totalPrice,
  items,
  formatPrice,
}: Props) {
  const subtotal = items.reduce((sum, item) => {
    const price = Number(item.productPrice);
    const quantity = Number(item.quantity);

    return sum + price * quantity;
  }, 0);

  const finalTotal = Number(totalPrice);

  const discount = roundMoney(subtotal - finalTotal);

  return (
    <aside className="h-fit lg:sticky lg:top-6">
      <div
        className="
          rounded-2xl
          border
          border-[#243047]
          bg-[#0F1726]
          p-6
        "
      >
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
              border-[#EF4444]/25
              bg-[#EF4444]/10
              text-[#EF4444]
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
                  bg-gradient-to-b
                  from-[#7C3AED]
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
              خلاصه پرداخت
            </h2>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">مبلغ کالاها</span>

            <span className="font-bold tracking-tight text-[#F8FAFC]">
              {formatPrice(subtotal)} تومان
            </span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">تخفیف</span>

              <span className="font-bold tracking-tight text-[#22C55E]">
                - {formatPrice(discount)} تومان
              </span>
            </div>
          )}

          <div className="border-t border-dashed border-[#243047] pt-4">
            <div className="flex items-end justify-between">
              <span className="text-xs font-bold text-slate-300">
                مبلغ نهایی
              </span>

              <div className="text-left">
                <span className="text-xl font-extrabold tracking-tight text-[#F8FAFC]">
                  {formatPrice(finalTotal)}
                </span>

                <span className="mr-1 text-[11px] text-slate-500">تومان</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}