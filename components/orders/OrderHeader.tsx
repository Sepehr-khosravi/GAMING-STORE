import { ArrowRight, CalendarDays, Hash } from "lucide-react";

type Props = {
  orderId: number;
  createdAt: string;
};

export default function OrderHeader({ orderId, createdAt }: Props) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <button
          onClick={() => (window.location.href = "/dashboard/orders")}
          className="
            mb-5
            flex
            items-center
            gap-2
            text-[11px]
            font-bold
            text-slate-500
            transition-colors
            duration-200
            hover:text-[#F8FAFC]
          "
        >
          <ArrowRight size={15} />
          سفارش‌های من
        </button>

        <div className="flex items-center gap-2">
          <span
            className="
              h-[3px]
              w-6
              rounded-full
              bg-gradient-to-r
              from-[#7C3AED]
              to-[#22D3EE]
            "
          />

          <span
            className="
              text-[10px]
              font-bold
              uppercase
              tracking-[0.25em]
              text-[#22D3EE]
            "
          >
            Order
          </span>
        </div>

        <h1
          className="
            mt-3
            text-2xl
            font-extrabold
            tracking-tight
            text-[#F8FAFC]
            sm:text-3xl
          "
        >
          جزئیات سفارش
        </h1>

        <div
          className="
            mt-3
            flex
            flex-wrap
            items-center
            gap-4
            text-xs
            text-slate-400
          "
        >
          <span className="flex items-center gap-2">
            <Hash size={14} className="text-[#22D3EE]" />
            سفارش{" "}
            <span className="font-extrabold tracking-tight text-[#F8FAFC]">
              #{orderId}
            </span>
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-[#243047] sm:block" />

          <span className="flex items-center gap-2">
            <CalendarDays size={14} />
            {createdAt}
          </span>
        </div>
      </div>
    </div>
  );
}