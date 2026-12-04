"use client";

import { FormEvent, useState } from "react";
import { ArrowLeft, Mail, MessageSquare, Send } from "lucide-react";

const contactMethods = [
  {
    title: "پشتیبانی",
    value: "support@example.com",
    description: "برای سؤالات مربوط به سفارش، محصول و خرید",
  },
  {
    title: "تماس تلفنی",
    value: "021 1234 5678",
    description: "شنبه تا پنجشنبه، ۹ صبح تا ۶ عصر",
  },
  {
    title: "آدرس",
    value: "تهران، خیابان مثال",
    description: "دفتر مرکزی و واحد پشتیبانی",
  },
];

const faqs = [
  {
    question: "چطور می‌توانم وضعیت سفارش خود را ببینم؟",
    answer:
      "بعد از ورود به حساب کاربری، از بخش سفارش‌های من می‌توانید وضعیت سفارش خود را مشاهده کنید.",
  },
  {
    question: "چطور با پشتیبانی تماس بگیرم؟",
    answer:
      "می‌توانید از طریق فرم تماس، ایمیل یا شماره تلفن درج‌شده در همین صفحه با ما در ارتباط باشید.",
  },
  {
    question: "آیا امکان پیگیری سفارش وجود دارد؟",
    answer:
      "بله. سفارش‌های ثبت‌شده دارای وضعیت هستند و اطلاعات آن‌ها از حساب کاربری قابل مشاهده است.",
  },
  {
    question: "اگر محصولی که می‌خواهم موجود نباشد چه کنم؟",
    answer:
      "می‌توانید با پشتیبانی تماس بگیرید تا درباره موجودی و زمان تأمین محصول راهنمایی‌تان کنیم.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSending(true);
    setSent(false);

    // Connect this to your API later.
    setTimeout(() => {
      setSending(false);
      setSent(true);

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 900);
  }

  return (
    <main
      dir="rtl"
      className="relative min-h-screen bg-[#080D18] text-[#F8FAFC]"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -top-32
          right-0
          h-96
          w-96
          rounded-full
          bg-[#7C3AED]/[0.05]
          blur-[120px]
        "
      />

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          top-1/2
          left-0
          h-96
          w-96
          rounded-full
          bg-[#22D3EE]/[0.03]
          blur-[130px]
        "
      />

      {/* ==========================================
          Hero
      ========================================== */}

      <section className="relative border-b border-[#243047]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-6 flex items-center gap-3">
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
                  Contact us
                </span>
              </div>

              <h1
                className="
                  text-5xl
                  font-extrabold
                  leading-[1.05]
                  tracking-tight
                  text-[#F8FAFC]
                  sm:text-6xl
                  lg:text-7xl
                "
              >
                با ما
                <br />
                <span className="text-[#7C3AED]">در ارتباط باش.</span>
              </h1>
            </div>

            <div className="flex items-end">
              <p
                className="
                  max-w-lg
                  text-sm
                  leading-8
                  text-slate-400
                  sm:text-base
                "
              >
                سؤال، پیشنهاد یا مشکلی داری؟ پیام خودت را برای ما ارسال کن.
                تیم پشتیبانی آماده پاسخگویی به شماست.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          Contact methods
      ========================================== */}

      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="grid border-y border-[#243047] md:grid-cols-3">
            {contactMethods.map((method, index) => (
              <div
                key={method.title}
                className={`
                  px-6
                  py-8
                  sm:px-8
                  ${
                    index !== 0
                      ? "border-t border-[#243047] md:border-r md:border-t-0"
                      : ""
                  }
                `}
              >
                <span
                  className="
                    font-mono
                    text-[11px]
                    font-bold
                    text-[#22D3EE]
                  "
                >
                  0{index + 1}
                </span>

                <h2 className="mt-8 text-base font-extrabold tracking-tight text-[#F8FAFC]">
                  {method.title}
                </h2>

                <p
                  dir="ltr"
                  className="
                    mt-3
                    text-right
                    text-sm
                    font-bold
                    tracking-tight
                    text-[#F8FAFC]
                  "
                >
                  {method.value}
                </p>

                <p className="mt-2 text-[11px] leading-6 text-slate-500">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          Contact form
      ========================================== */}

      <section className="relative bg-[#0F1726]/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            {/* Text */}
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
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.25em]
                    text-[#22D3EE]
                  "
                >
                  Send a message
                </span>
              </div>

              <h2
                className="
                  mt-4
                  text-3xl
                  font-extrabold
                  tracking-tight
                  text-[#F8FAFC]
                  sm:text-4xl
                "
              >
                پیام خودت را
                <br />
                ارسال کن.
              </h2>

              <p
                className="
                  mt-5
                  max-w-md
                  text-xs
                  leading-7
                  text-slate-400
                  sm:text-sm
                "
              >
                فرم روبه‌رو را تکمیل کنید. پیام شما برای تیم پشتیبانی ارسال
                می‌شود و در اولین فرصت پاسخ خواهیم داد.
              </p>

              <div className="mt-10 border-t border-[#243047] pt-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  زمان معمول پاسخگویی
                </p>

                <p className="mt-2 text-sm font-extrabold tracking-tight text-[#22C55E]">
                  کمتر از یک روز کاری
                </p>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="
                rounded-2xl
                border
                border-[#243047]
                bg-[#0F1726]
                p-6
                shadow-[0_20px_60px_-25px_rgba(0,0,0,0.5)]
                sm:p-8
              "
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2.5 block text-[11px] font-bold text-slate-300"
                  >
                    نام و نام خانوادگی
                  </label>

                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        name: event.target.value,
                      })
                    }
                    placeholder="نام شما"
                    className="
                      h-12
                      w-full
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                      px-4
                      text-sm
                      text-[#F8FAFC]
                      outline-none
                      transition-all
                      duration-200
                      placeholder:text-slate-600
                      focus:border-[#7C3AED]/60
                      focus:ring-2
                      focus:ring-[#7C3AED]/20
                    "
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2.5 block text-[11px] font-bold text-slate-300"
                  >
                    ایمیل
                  </label>

                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        email: event.target.value,
                      })
                    }
                    placeholder="you@example.com"
                    dir="ltr"
                    className="
                      h-12
                      w-full
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                      px-4
                      text-left
                      text-sm
                      text-[#F8FAFC]
                      outline-none
                      transition-all
                      duration-200
                      placeholder:text-slate-600
                      focus:border-[#7C3AED]/60
                      focus:ring-2
                      focus:ring-[#7C3AED]/20
                    "
                  />
                </div>

                {/* Subject */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="subject"
                    className="mb-2.5 block text-[11px] font-bold text-slate-300"
                  >
                    موضوع
                  </label>

                  <input
                    id="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        subject: event.target.value,
                      })
                    }
                    placeholder="موضوع پیام"
                    className="
                      h-12
                      w-full
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                      px-4
                      text-sm
                      text-[#F8FAFC]
                      outline-none
                      transition-all
                      duration-200
                      placeholder:text-slate-600
                      focus:border-[#7C3AED]/60
                      focus:ring-2
                      focus:ring-[#7C3AED]/20
                    "
                  />
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-2.5 block text-[11px] font-bold text-slate-300"
                  >
                    پیام
                  </label>

                  <textarea
                    id="message"
                    required
                    rows={7}
                    value={form.message}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        message: event.target.value,
                      })
                    }
                    placeholder="پیام خود را اینجا بنویسید..."
                    className="
                      w-full
                      resize-none
                      rounded-xl
                      border
                      border-[#243047]
                      bg-[#162033]
                      px-4
                      py-3
                      text-sm
                      leading-7
                      text-[#F8FAFC]
                      outline-none
                      transition-all
                      duration-200
                      placeholder:text-slate-600
                      focus:border-[#7C3AED]/60
                      focus:ring-2
                      focus:ring-[#7C3AED]/20
                    "
                  />
                </div>
              </div>

              {/* Success */}
              {sent && (
                <div
                  className="
                    mt-5
                    flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-[#22C55E]/25
                    bg-[#22C55E]/10
                    px-4
                    py-3
                    text-[11px]
                    font-bold
                    text-[#22C55E]
                  "
                >
                  <Send size={13} />
                  پیام شما با موفقیت ثبت شد.
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={sending}
                className="
                  mt-6
                  flex
                  h-12
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-[#7C3AED]
                  to-[#8B5CF6]
                  text-[11px]
                  font-bold
                  text-[#F8FAFC]
                  transition-all
                  duration-200
                  hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
                  active:scale-[0.99]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {sending ? (
                  <>
                    <span
                      className="
                        h-4
                        w-4
                        animate-spin
                        rounded-full
                        border-2
                        border-[#F8FAFC]/25
                        border-t-[#F8FAFC]
                      "
                    />
                    در حال ارسال...
                  </>
                ) : (
                  <>
                    <MessageSquare size={14} />
                    ارسال پیام
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ==========================================
          FAQ
      ========================================== */}

      <section className="relative">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="mb-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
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
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-[#22D3EE]
                "
              >
                FAQ
              </span>
            </div>

            <h2
              className="
                text-3xl
                font-extrabold
                tracking-tight
                text-[#F8FAFC]
                sm:text-4xl
              "
            >
              سؤالات متداول
            </h2>

            <p className="mt-4 text-xs text-slate-400 sm:text-sm">
              پاسخ بعضی از سؤالات رایج کاربران
            </p>
          </div>

          <div className="border-t border-[#243047]">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div key={faq.question} className="border-b border-[#243047]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="
                      group
                      flex
                      w-full
                      items-center
                      justify-between
                      gap-5
                      py-6
                      text-right
                    "
                  >
                    <span
                      className="
                        text-sm
                        font-bold
                        tracking-tight
                        text-[#F8FAFC]
                        transition-colors
                        duration-200
                        group-hover:text-[#22D3EE]
                      "
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        text-base
                        transition-all
                        duration-300
                        ${
                          isOpen
                            ? "rotate-45 border-[#7C3AED]/60 bg-[#7C3AED]/20 text-[#22D3EE]"
                            : "border-[#243047] bg-[#162033] text-slate-400 group-hover:border-[#7C3AED]/40 group-hover:text-[#F8FAFC]"
                        }
                      `}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`
                      grid
                      transition-all
                      duration-300
                      ${
                        isOpen
                          ? "grid-rows-[1fr] pb-6 opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }
                    `}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl text-xs leading-7 text-slate-400 sm:text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          Final CTA
      ========================================== */}

      <section className="relative border-t border-[#243047]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div
            className="
              relative
              flex
              flex-col
              gap-6
              overflow-hidden
              rounded-2xl
              bg-gradient-to-br
              from-[#7C3AED]
              via-[#6D28D9]
              to-[#22D3EE]
              px-6
              py-10
              text-[#F8FAFC]
              shadow-[0_30px_80px_-30px_rgba(124,58,237,0.6)]
              sm:px-10
              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            {/* Decorative ring */}
            <div
              aria-hidden
              className="
                absolute
                -right-20
                -top-20
                h-52
                w-52
                rounded-full
                border
                border-white/20
              "
            />

            <div className="relative">
              <h2 className="text-2xl font-extrabold tracking-tight">
                هنوز سؤالی داری؟
              </h2>

              <p className="mt-2 text-xs text-slate-200 sm:text-sm">
                ما اینجاییم تا کمکت کنیم.
              </p>
            </div>

            <a
              href="mailto:support@example.com"
              className="
                group
                relative
                inline-flex
                h-11
                w-fit
                items-center
                gap-2
                rounded-xl
                border
                border-[#F8FAFC]/25
                bg-[#080D18]/60
                px-6
                text-[11px]
                font-bold
                text-[#F8FAFC]
                backdrop-blur-md
                transition-all
                duration-200
                hover:border-[#F8FAFC]/60
                hover:bg-[#080D18]/80
                active:scale-[0.98]
              "
            >
              <Mail size={14} />
              ارسال ایمیل
              <ArrowLeft
                size={13}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}