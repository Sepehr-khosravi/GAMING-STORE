export default function OrderSkeleton() {
  return (
    <div
      className="
        animate-pulse
        rounded-2xl
        border
        border-[#243047]
        bg-[#0F1726]
        p-6
      "
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="h-2.5 w-12 rounded bg-[#162033]" />
          <div className="mt-2 h-4 w-20 rounded bg-[#162033]" />
        </div>

        <div className="h-8 w-28 rounded-full bg-[#162033]" />
      </div>

      <div className="mt-6 flex gap-3">
        <div className="h-14 w-14 rounded-2xl bg-[#162033]" />

        <div className="flex-1">
          <div className="h-3 w-40 rounded bg-[#162033]" />
          <div className="mt-2 h-2.5 w-24 rounded bg-[#162033]" />
        </div>
      </div>

      <div
        className="
          mt-6
          flex
          items-center
          justify-between
          border-t
          border-[#243047]
          pt-5
        "
      >
        <div>
          <div className="h-2.5 w-24 rounded bg-[#162033]" />
          <div className="mt-2 h-4 w-28 rounded bg-[#162033]" />
        </div>

        <div className="h-11 w-28 rounded-xl bg-[#162033]" />
      </div>
    </div>
  );
}