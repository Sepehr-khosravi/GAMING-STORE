const Loading = () => {
  return (
    <div
      className="
        flex
        min-h-screen
        w-full
        flex-col
        items-center
        justify-center
        bg-[#080D18]
        p-5
      "
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -top-40
          right-0
          h-96
          w-96
          rounded-full
          bg-[#7C3AED]/[0.05]
          blur-[120px]
        "
      />

      <div className="relative flex w-full max-w-md flex-col items-center gap-8">
        {/* Spinner */}
        <div
          className="
            h-12
            w-12
            animate-spin
            rounded-full
            border-4
            border-[#243047]
            border-t-[#22D3EE]
          "
        />

        {/* Skeleton */}
        <div className="flex w-full animate-pulse flex-col gap-3">
          <div
            className="
              h-5
              w-full
              rounded-lg
              border
              border-[#243047]
              bg-[#162033]
            "
          />

          <div
            className="
              h-5
              w-3/5
              rounded-lg
              border
              border-[#243047]
              bg-[#162033]
            "
          />

          <div
            className="
              h-24
              w-full
              rounded-xl
              border
              border-[#243047]
              bg-[#162033]
            "
          />
        </div>
      </div>

      <p className="relative mt-8 animate-pulse text-[11px] font-bold tracking-wider text-slate-400">
        در حال آماده‌سازی بازی‌ها...
      </p>
    </div>
  );
};

export default Loading;