export default function SearchSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="
            overflow-hidden
            rounded-2xl
            border
            border-[#243047]
            bg-[#0F1726]
            p-2.5
            animate-pulse
          "
        >
          {/* Image */}
          <div
            className="
              aspect-square
              rounded-xl
              border
              border-[#243047]
              bg-[#162033]
            "
          />

          {/* Content */}
          <div className="space-y-2.5 px-1 py-3">
            <div className="h-3 w-3/4 rounded-full bg-[#162033]" />
            <div className="h-2.5 w-1/2 rounded-full bg-[#162033]" />
            <div className="h-4 w-1/3 rounded-full bg-[#162033]" />
          </div>
        </div>
      ))}
    </div>
  );
}