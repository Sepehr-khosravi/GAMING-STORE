import { Package } from "lucide-react";

import type { OrderItem } from "@/app/dashboard/orders/[id]/page";

type Props = {
  items: OrderItem[];
  formatPrice: (value: number | string) => string;
};

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export default function OrderItems({ items, formatPrice }: Props) {
  return (
    <section
      className="
        overflow-hidden
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
      "
    >
      <div className="border-b border-[#243047] px-6 py-5">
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
            Items
          </span>
        </div>

        <h2 className="mt-1.5 text-base font-extrabold tracking-tight text-[#F8FAFC]">
          محصولات سفارش
        </h2>

        <p className="mt-1 text-[11px] text-slate-400">
          {formatPrice(items.reduce((sum, item) => sum + item.quantity, 0))}{" "}
          کالا
        </p>
      </div>

      <div className="divide-y divide-[#243047]">
        {items.map((item) => {
          const basePrice = Number(item.productPrice);
          const offer = Number(item.productOffer);
          const finalUnitPrice = roundMoney(basePrice * (1 - offer / 100));
          const lineTotal = Number(item.totalPrice);

          return (
            <div
              key={item.id}
              className="
                flex
                flex-col
                gap-4
                p-4
                sm:flex-row
                sm:items-center
                sm:p-5
                lg:p-6
              "
            >
              <div className="flex min-w-0 flex-1 gap-3 sm:gap-4">
                <div
                  className="
                    flex
                    h-14
                    w-14
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-[#243047]
                    bg-[#162033]
                    sm:h-16
                    sm:w-16
                    sm:rounded-2xl
                  "
                >
                  <Package
                    size={19}
                    className="text-[#7C3AED]/60 sm:size-[21px]"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3
                    className="
                      break-words
                      text-sm
                      font-bold
                      leading-6
                      tracking-tight
                      text-[#F8FAFC]
                    "
                  >
                    {item.productTitle}
                  </h3>

                  <div
                    className="
                      mt-2
                      flex
                      flex-wrap
                      gap-x-3
                      gap-y-1.5
                      text-[11px]
                      text-slate-400
                      sm:gap-x-4
                      sm:text-xs
                    "
                  >
                    <span>تعداد: {formatPrice(item.quantity)}</span>

                    <span className="hidden h-1 w-1 self-center rounded-full bg-[#243047] sm:block" />

                    <span>
                      قیمت واحد: {formatPrice(finalUnitPrice)} تومان
                    </span>

                    {offer > 0 && (
                      <>
                        <span className="hidden h-1 w-1 self-center rounded-full bg-[#243047] sm:block" />

                        <span className="font-bold text-[#22C55E]">
                          {formatPrice(offer)}٪ تخفیف
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div
                className="
                  flex
                  items-center
                  justify-between
                  border-t
                  border-[#243047]
                  pt-3
                  sm:block
                  sm:border-0
                  sm:pt-0
                  sm:text-left
                "
              >
                <span className="text-[11px] text-slate-500 sm:hidden">
                  مبلغ
                </span>

                <div>
                  <p className="text-sm font-extrabold tracking-tight text-[#F8FAFC] sm:text-base">
                    {formatPrice(lineTotal)}
                  </p>

                  <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
                    تومان
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}