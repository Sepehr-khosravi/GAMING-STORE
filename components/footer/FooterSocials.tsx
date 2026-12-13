
import {
  Send,
  MessageCircle,
  Mail,
  Globe,
  Smartphone,
  Video,
} from "lucide-react";

const socials = [
  { label: "Telegram", icon: Send, href: "#" },
  // { label: "Community", icon: MessageCircle, href: "#" },
  { label: "Email", icon: Mail, href: "#" },
  { label: "Website", icon: Globe, href: "#" },
  // { label: "Mobile", icon: Smartphone, href: "#" },
  // { label: "Video", icon: Video, href: "#" },
];

export default function FooterSocials() {
  return (
    <div>
      <h3 className="text-sm font-extrabold text-white">
        ما را دنبال کنید
      </h3>

      <div className="mt-2 h-0.5 w-6 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#22D3EE]" />

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {socials.map(({ label, icon: Icon, href }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="
              group
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-[#243047]
              bg-[#0F1726]
              text-slate-500
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#22D3EE]/40
              hover:bg-[#22D3EE]/10
              hover:text-[#22D3EE]
              hover:shadow-[0_8px_25px_rgba(34,211,238,0.08)]
            "
          >
            <Icon
              size={17}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
