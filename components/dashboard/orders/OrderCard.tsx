import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Gamepad2,
  Package,
  RefreshCcw,
  Truck,
  XCircle,
} from "lucide-react";

type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

type OrderItem = {
  id: number;
  quantity: number;
  price: number | string;
  title?: string;
  product?: {
    id: number;
    title: string;
    images: string[];
  };
};

type Order = {
  id: number;
  totalPrice: number | string;
  status: OrderStatus;
  paymentStatus: string;
  items: OrderItem[];
  createdAt: string;
};

function formatPrice(value: number | string) {
  return new Intl.NumberFormat("fa-IR").format(Number(value));
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

function getStatus(status: OrderStatus) {
  switch (status) {
    case "PENDING":
      return {
        label: "در انتظار بررسی",
        icon: Clock3,
        className:
          "border-[#F59E0B]/25 bg-[#F59E0B]/10 text-[#F59E0B]",
      };

    case "PROCESSING":
      return {
        label: "در حال پردازش",
        icon: Package,
        className:
          "border-[#22D3EE]/25 bg-[#22D3EE]/10 text-[#22D3EE]",
      };

    case "SHIPPED":
      return {
        label: "ارسال شده",
        icon: Truck,
        className:
          "border-[#7C3AED]/25 bg-[#7C3AED]/10 text-[#7C3AED]",
      };

    case "DELIVERED":
      return {
        label: "تحویل داده شده",
        icon: CheckCircle2,
        className:
          "border-[#22C55E]/25 bg-[#22C55E]/10 text-[#22C55E]",
      };

    case "CANCELLED":
      return {
        label: "لغو شده",
        icon: XCircle,
        className:
          "border-[#EF4444]/25 bg-[#EF4444]/10 text-[#EF4444]",
      };

    case "REFUNDED":
      return {
        label: "بازپرداخت شده",
        icon: RefreshCcw,
        className:
          "border-[#7C3AED]/25 bg-[#7C3AED]/10 text-[#7C3AED]",
      };

    default:
      return {
        label: "نامشخص",
        icon: Clock3,
        className:
          "border-[#243047] bg-[#162033] text-slate-400",
      };
  }
}

export default function OrderCard({ order }: { order: Order }) {
  const status = getStatus(order.status);

  const StatusIcon = status.icon;

  const firstItem = order.items[0];

  const itemCount = order.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <article
      className="
        overflow-hidden
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#7C3AED]/45
        hover:shadow-[0_18px_45px_rgba(0,0,0,0.28),0_0_25px_rgba(124,58,237,0.08)]
      "
    >
      <div className="p-5 sm:p-6">
        {/* Top */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
                Order
              </span>
            </div>

            <h3 className="mt-1.5 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
              #{order.id}
            </h3>
          </div>

          <div
            className={`
              inline-flex
              items-center
              gap-1.5
              self-start
              rounded-lg
              border
              px-2.5
              py-1.5
              text-[10px]
              font-bold
              sm:self-auto
              ${status.className}
            `}
          >
            <StatusIcon size={12} />
            {status.label}
          </div>
        </div>

        {/* Products preview */}
        <div className="mt-5 flex items-center gap-3">
          <div className="flex -space-x-3 space-x-reverse">
            {order.items.slice(0, 4).map((item) => {
              const image = item.product?.images?.[0];

              return (
                <div
                  key={item.id}
                  className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-2xl
                    border-2
                    border-[#0F1726]
                    bg-[#162033]
                  "
                >
                  {image ? (
                    <img
                      src={image}
                      alt={item.product?.title || "Product"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Gamepad2 size={20} className="text-[#7C3AED]/50" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mr-2 min-w-0">
            <p className="truncate text-xs font-bold tracking-tight text-[#F8FAFC]">
              {firstItem?.product?.title || firstItem?.title || "محصول"}
            </p>

            {order.items.length > 1 && (
              <p className="mt-1 text-[10px] text-slate-400">
                و{" "}
                {new Intl.NumberFormat("fa-IR").format(
                  order.items.length - 1
                )}{" "}
                محصول دیگر
              </p>
            )}

            <p className="mt-1 text-[10px] text-slate-500">
              مجموعاً{" "}
              {new Intl.NumberFormat("fa-IR").format(itemCount)} عدد
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="
            mt-6
            flex
            flex-col
            gap-4
            border-t
            border-[#243047]
            pt-5
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <p className="text-[10px] text-slate-500">
              {formatDate(order.createdAt)}
            </p>

            <p className="mt-1 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
              {formatPrice(order.totalPrice)}{" "}
              <span className="text-[10px] font-medium text-slate-500">
                تومان
              </span>
            </p>
          </div>

          <Link
            href={`/dashboard/orders/${order.id}`}
            className="
              inline-flex
              h-11
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-[#7C3AED]
              to-[#8B5CF6]
              px-5
              text-[11px]
              font-bold
              text-[#F8FAFC]
              transition-all
              duration-200
              hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
              active:scale-[0.98]
            "
          >
            جزئیات سفارش
            <ArrowLeft size={13} />
          </Link>
        </div>
      </div>
    </article>
  );
}