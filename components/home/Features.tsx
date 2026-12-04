import React from "react";
import {
  ShieldCheck,
  Truck,
  Clock,
  Sparkles,
} from "lucide-react";

const features = [
  {
    id: 1,
    title: "اصالت کالا",
    subtitle: "واردات مستقیم و ضمانت کیفیت",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "ارسال سراسری",
    subtitle: "تهران سریع، شهرستان با تیپاکس",
    icon: Truck,
  },
  {
    id: 3,
    title: "۲۵ سال تجربه",
    subtitle: "واردات از چین و دبی",
    icon: Clock,
  },
];

export default function Features() {
  return (
    <section className="relative w-full overflow-hidden border-y border-[#243047]/60 bg-[#080D18]">
      {/* Ambient Glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-[220px] w-[220px] -translate-y-1/2 rounded-full bg-[#7C3AED]/[0.05] blur-[100px]" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-[180px] w-[180px] -translate-y-1/2 rounded-full bg-[#22D3EE]/[0.035] blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <div className="flex flex-wrap items-stretch justify-center">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <React.Fragment key={feature.id}>
                <div
                  className="
                    group
                    flex
                    w-full
                    max-w-[280px]
                    flex-1
                    flex-col
                    items-center
                    justify-center
                    px-5
                    py-5
                    text-center
                    transition-all
                    duration-300
                    sm:min-w-[220px]
                    md:py-4
                  "
                >
                  {/* Icon */}
                  <div
                    className="
                      relative
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-[#243047]
                      bg-[#0F1726]
                      transition-all
                      duration-300
                      group-hover:border-[#7C3AED]/40
                      group-hover:bg-[#7C3AED]/10
                      group-hover:shadow-[0_0_25px_rgba(124,58,237,0.12)]
                    "
                  >
                    <div
                      className="
                        pointer-events-none
                        absolute
                        inset-0
                        rounded-2xl
                        bg-gradient-to-br
                        from-[#7C3AED]/10
                        via-transparent
                        to-[#22D3EE]/5
                        opacity-0
                        transition-opacity
                        duration-300
                        group-hover:opacity-100
                      "
                    />

                    <Icon
                      className="
                        relative
                        h-5
                        w-5
                        text-slate-400
                        transition-all
                        duration-300
                        group-hover:scale-110
                        group-hover:text-[#A78BFA]
                      "
                      strokeWidth={1.7}
                    />
                  </div>

                  {/* Title */}
                  <div className="mt-3 flex items-center gap-1.5">
                    <h3
                      className="
                        text-sm
                        font-extrabold
                        text-white
                        transition-colors
                        duration-300
                        group-hover:text-[#E9D5FF]
                      "
                    >
                      {feature.title}
                    </h3>

                    {index === 0 && (
                      <Sparkles className="h-3 w-3 text-[#22D3EE]" />
                    )}
                  </div>

                  {/* Subtitle */}
                  <p
                    className="
                      mt-1.5
                      max-w-[190px]
                      text-[10px]
                      font-medium
                      leading-6
                      text-slate-500
                      transition-colors
                      duration-300
                      group-hover:text-slate-400
                      sm:text-[11px]
                    "
                  >
                    {feature.subtitle}
                  </p>
                </div>

                {/* Desktop Divider */}
                {index < features.length - 1 && (
                  <div className="hidden h-16 w-px self-center bg-gradient-to-b from-transparent via-[#243047] to-transparent md:block" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
