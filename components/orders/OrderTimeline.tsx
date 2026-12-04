import { Check, Clock3, Package, Truck, X } from "lucide-react";

import type { OrderStatusType } from "@/app/dashboard/orders/[id]/page";

type Props = {
  status: OrderStatusType;
  createdAt: string;
};

const steps = [
  {
    key: "PENDING",
    title: "ثبت سفارش",
    description: "سفارش شما ثبت شده است",
    icon: Clock3,
  },
  {
    key: "PROCESSING",
    title: "در حال پردازش",
    description: "سفارش در حال آماده‌سازی است",
    icon: Package,
  },
  {
    key: "SHIPPED",
    title: "ارسال شده",
    description: "سفارش تحویل شرکت حمل شده است",
    icon: Truck,
  },
  {
    key: "DELIVERED",
    title: "تحویل داده شده",
    description: "سفارش با موفقیت تحویل داده شد",
    icon: Check,
  },
];

const order = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED"];

export default function OrderTimeline({ status }: Props) {
  if (status === "CANCELLED" || status === "REFUNDED") {
    const isCancelled = status === "CANCELLED";

    return (
      <div
        className="
          rounded-2xl
          border
          border-[#243047]
          bg-[#0F1726]
          p-6
        "
      >
        <div className="flex items-center gap-4">
          <div
            className={`
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              border
              ${
                isCancelled
                  ? "border-[#EF4444]/25 bg-[#EF4444]/10 text-[#EF4444]"
                  : "border-[#7C3AED]/25 bg-[#7C3AED]/10 text-[#7C3AED]"
              }
            `}
          >
            <X size={20} />
          </div>

          <div>
            <h2 className="text-sm font-extrabold tracking-tight text-[#F8FAFC]">
              {isCancelled ? "سفارش لغو شده" : "سفارش بازپرداخت شده"}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              وضعیت نهایی این سفارش است.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentIndex = order.indexOf(status);

  return (
    <div
      className="
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        p-6
      "
    >
      <div className="mb-7 flex items-center gap-2">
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
          Timeline
        </span>
      </div>

      <h2 className="mb-7 text-base font-extrabold tracking-tight text-[#F8FAFC]">
        وضعیت سفارش
      </h2>

      <div className="relative">
        <div
          className="
            absolute
            left-[23px]
            right-[23px]
            top-6
            hidden
            h-px
            bg-[#243047]
            sm:block
          "
        />

        <div className="grid gap-7 sm:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            const completed = index <= currentIndex;
            const current = index === currentIndex;

            return (
              <div key={step.key} className="relative text-center">
                <div
                  className="
                    relative
                    z-10
                    mx-auto
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#0F1726]
                  "
                >
                  <div
                    className={`
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-xl
                      border
                      transition-all
                      duration-300
                      ${
                        completed
                          ? "border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]"
                          : "border-[#243047] bg-[#162033] text-slate-600"
                      }
                      ${current ? "ring-4 ring-[#22C55E]/15" : ""}
                    `}
                  >
                    <Icon size={17} />
                  </div>
                </div>

                <h3
                  className={`
                    mt-3
                    text-sm
                    font-bold
                    tracking-tight
                    ${
                      completed
                        ? "text-[#F8FAFC]"
                        : "text-slate-500"
                    }
                  `}
                >
                  {step.title}
                </h3>

                <p className="mt-1 text-[11px] leading-5 text-slate-500">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}