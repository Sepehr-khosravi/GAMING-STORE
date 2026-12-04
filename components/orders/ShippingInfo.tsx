import { MapPin, Phone, UserRound } from "lucide-react";

type Props = {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
};

export default function ShippingInfo({
  firstName,
  lastName,
  phone,
  address,
}: Props) {
  return (
    <section
      className="
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        p-6
      "
    >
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
          Delivery
        </span>
      </div>

      <h2 className="mt-1.5 text-base font-extrabold tracking-tight text-[#F8FAFC]">
        اطلاعات تحویل
      </h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div
          className="
            rounded-xl
            border
            border-[#243047]
            bg-[#162033]
            p-4
          "
        >
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
            <UserRound size={14} className="text-[#22D3EE]" />
            گیرنده
          </div>

          <p className="mt-2 text-sm font-bold tracking-tight text-[#F8FAFC]">
            {firstName} {lastName}
          </p>
        </div>

        <div
          className="
            rounded-xl
            border
            border-[#243047]
            bg-[#162033]
            p-4
          "
        >
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
            <Phone size={14} className="text-[#22D3EE]" />
            شماره تماس
          </div>

          <p
            dir="ltr"
            className="mt-2 text-right text-sm font-bold tracking-tight text-[#F8FAFC]"
          >
            {phone}
          </p>
        </div>

        <div
          className="
            rounded-xl
            border
            border-[#243047]
            bg-[#162033]
            p-4
            sm:col-span-2
          "
        >
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
            <MapPin size={14} className="text-[#22D3EE]" />
            آدرس
          </div>

          <p className="mt-2 text-xs font-medium leading-7 text-slate-300">
            {address}
          </p>
        </div>
      </div>
    </section>
  );
}