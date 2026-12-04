import {
  CheckCircle2,
  Clock3,
  CreditCard,
  XCircle,
  RotateCcw,
  PackageCheck,
} from "lucide-react";

import type {
  OrderStatusType,
  PaymentStatusType,
} from "@/app/dashboard/orders/[id]/page";

type Props = {
  status: OrderStatusType;
  paymentStatus: PaymentStatusType;
};

const orderStatusMap = {
  PENDING: {
    label: "در انتظار پردازش",
    icon: Clock3,
    className:
      "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/25",
  },
  PROCESSING: {
    label: "در حال پردازش",
    icon: PackageCheck,
    className:
      "bg-[#22D3EE]/10 text-[#22D3EE] border-[#22D3EE]/25",
  },
  SHIPPED: {
    label: "ارسال شده",
    icon: PackageCheck,
    className:
      "bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/25",
  },
  DELIVERED: {
    label: "تحویل داده شده",
    icon: CheckCircle2,
    className:
      "bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/25",
  },
  CANCELLED: {
    label: "لغو شده",
    icon: XCircle,
    className:
      "bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/25",
  },
  REFUNDED: {
    label: "مبلغ بازپرداخت شده",
    icon: RotateCcw,
    className:
      "bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/25",
  },
};

const paymentStatusMap = {
  PENDING: {
    label: "در انتظار پرداخت",
    className:
      "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/25",
  },
  PAID: {
    label: "پرداخت موفق",
    className:
      "bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/25",
  },
  FAILED: {
    label: "پرداخت ناموفق",
    className:
      "bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/25",
  },
  REFUNDED: {
    label: "بازپرداخت شده",
    className:
      "bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/25",
  },
};

export default function OrderStatus({ status, paymentStatus }: Props) {
  const order = orderStatusMap[status];
  const payment = paymentStatusMap[paymentStatus];

  const OrderIcon = order.icon;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div
        className="
          rounded-2xl
          border
          border-[#243047]
          bg-[#0F1726]
          p-5
        "
      >
        <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          وضعیت سفارش
        </p>

        <div
          className={`
            inline-flex
            items-center
            gap-2
            rounded-xl
            border
            px-3.5
            py-2
            text-xs
            font-bold
            ${order.className}
          `}
        >
          <OrderIcon size={15} />
          {order.label}
        </div>
      </div>

      <div
        className="
          rounded-2xl
          border
          border-[#243047]
          bg-[#0F1726]
          p-5
        "
      >
        <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          وضعیت پرداخت
        </p>

        <div
          className={`
            inline-flex
            items-center
            gap-2
            rounded-xl
            border
            px-3.5
            py-2
            text-xs
            font-bold
            ${payment.className}
          `}
        >
          <CreditCard size={15} />
          {payment.label}
        </div>
      </div>
    </div>
  );
}