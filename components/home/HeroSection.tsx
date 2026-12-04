"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Sparkles,
} from "lucide-react";

type Banner = {
  id: number;
  url: string;

  // Optional fields.
  // اگر Backend فعلاً این‌ها را ندهد، fallback استفاده می‌شود.
  title?: string;
  description?: string;
  badge?: string;
  buttonText?: string;
  buttonUrl?: string;
};

type BannersResponse = {
  banners: Banner[];
};

const AUTOPLAY_TIME = 2500;
const TRANSITION_TIME = 850;

export default function HeroSection() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] =
    useState<number | null>(null);

  const [isChanging, setIsChanging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  /*
   * فقط برای انیمیشن ورود اولیه Article
   *
   * این مقدار بعد از اولین Load برای همیشه true می‌شود
   * و با تغییر Banner دوباره false نمی‌شود.
   */
  const [isHeroEntered, setIsHeroEntered] =
    useState(false);

  const autoplayRef =
    useRef<NodeJS.Timeout | null>(null);

  const transitionTimeoutRef =
    useRef<NodeJS.Timeout | null>(null);

  /*
   * =========================
   * Fetch banners
   * =========================
   */

  useEffect(() => {
    let isMounted = true;

    async function fetchBanners() {
      try {
        const response = await fetch("/api/banners", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch banners");
        }

        const data: BannersResponse =
          await response.json();

        if (!isMounted) return;

        setBanners(
          Array.isArray(data.banners)
            ? data.banners
            : []
        );
      } catch (error) {
        console.error(
          "Failed to fetch banners:",
          error
        );

        if (isMounted) {
          setBanners([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchBanners();

    return () => {
      isMounted = false;
    };
  }, []);

  /*
   * =========================
   * First Hero Article entry
   * =========================
   *
   * این effect فقط وقتی اولین Banner آماده شد اجرا می‌شود.
   *
   * بعد از true شدن isHeroEntered،
   * تغییر Banner دیگر روی آن اثری ندارد.
   */

  useEffect(() => {
    if (
      isLoading ||
      banners.length === 0 ||
      isHeroEntered
    ) {
      return;
    }

    const timeout = setTimeout(() => {
      setIsHeroEntered(true);
    }, 80);

    return () => {
      clearTimeout(timeout);
    };
  }, [
    isLoading,
    banners.length,
    isHeroEntered,
  ]);

  /*
   * =========================
   * Stop autoplay
   * =========================
   */

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  /*
   * =========================
   * Change slide
   * =========================
   */

  const goToSlide = useCallback(
    (index: number) => {
      if (
        banners.length <= 1 ||
        index === currentIndex ||
        isChanging
      ) {
        return;
      }

      let nextIndex = index;

      if (nextIndex < 0) {
        nextIndex = banners.length - 1;
      }

      if (nextIndex >= banners.length) {
        nextIndex = 0;
      }

      setPreviousIndex(currentIndex);
      setCurrentIndex(nextIndex);
      setIsChanging(true);

      if (transitionTimeoutRef.current) {
        clearTimeout(
          transitionTimeoutRef.current
        );
      }

      transitionTimeoutRef.current =
        setTimeout(() => {
          setPreviousIndex(null);
          setIsChanging(false);
        }, TRANSITION_TIME);
    },
    [
      banners.length,
      currentIndex,
      isChanging,
    ]
  );

  /*
   * =========================
   * Next / Previous
   * =========================
   */

  const goNext = useCallback(() => {
    if (banners.length <= 1) return;

    const nextIndex =
      currentIndex + 1 >= banners.length
        ? 0
        : currentIndex + 1;

    goToSlide(nextIndex);
  }, [
    banners.length,
    currentIndex,
    goToSlide,
  ]);

  const goPrevious = useCallback(() => {
    if (banners.length <= 1) return;

    const nextIndex =
      currentIndex - 1 < 0
        ? banners.length - 1
        : currentIndex - 1;

    goToSlide(nextIndex);
  }, [
    banners.length,
    currentIndex,
    goToSlide,
  ]);

  /*
   * =========================
   * Autoplay
   * =========================
   *
   * هر بار که currentIndex تغییر کند،
   * تایمر 2500ms از نو شروع می‌شود.
   *
   * این باعث می‌شود:
   * - autoplay دقیق باشد
   * - کلیک روی indicator تایمر را reset کند
   * - چند interval همزمان ساخته نشود
   */

  useEffect(() => {
    stopAutoplay();

    if (
      banners.length <= 1 ||
      isPaused
    ) {
      return;
    }

    autoplayRef.current = setInterval(() => {
      setCurrentIndex((previous) => {
        const next =
          previous + 1 >= banners.length
            ? 0
            : previous + 1;

        setPreviousIndex(previous);
        setIsChanging(true);

        if (transitionTimeoutRef.current) {
          clearTimeout(
            transitionTimeoutRef.current
          );
        }

        transitionTimeoutRef.current =
          setTimeout(() => {
            setPreviousIndex(null);
            setIsChanging(false);
          }, TRANSITION_TIME);

        return next;
      });
    }, AUTOPLAY_TIME);

    return () => {
      stopAutoplay();
    };
  }, [
    banners.length,
    currentIndex,
    isPaused,
    stopAutoplay,
  ]);

  /*
   * =========================
   * Cleanup transition
   * =========================
   */

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(
          transitionTimeoutRef.current
        );
      }

      if (autoplayRef.current) {
        clearInterval(
          autoplayRef.current
        );
      }
    };
  }, []);

  /*
   * =========================
   * Keyboard
   * =========================
   */

  useEffect(() => {
    if (banners.length <= 1) return;

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "ArrowLeft") {
        goPrevious();
      }

      if (event.key === "ArrowRight") {
        goNext();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [
    banners.length,
    goNext,
    goPrevious,
  ]);

  /*
   * =========================
   * Loading Skeleton
   * =========================
   */

  if (isLoading) {
    return (
      <section
        className="
          relative
          min-h-[calc(100svh-88px)]
          overflow-hidden
          bg-[#080D18]
        "
      >
        {/* Ambient background */}

        <div
          className="
            pointer-events-none
            absolute
            -left-40
            top-10
            h-[420px]
            w-[420px]
            rounded-full
            bg-[#7C3AED]/10
            blur-[100px]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-40
            -right-40
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#22D3EE]/5
            blur-[110px]
          "
        />

        {/* Skeleton background */}

        <div
          className="
            absolute
            inset-0
            overflow-hidden
            bg-[#0B1220]
          "
        >
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-br
              from-[#7C3AED]/[0.06]
              via-transparent
              to-[#22D3EE]/[0.04]
            "
          />

          {/* Lightweight shimmer */}

          <div
            className="
              absolute
              inset-y-0
              left-0
              w-1/2
              -translate-x-full
              animate-[banner-shimmer_1.8s_ease-in-out_infinite]
              bg-gradient-to-r
              from-transparent
              via-white/[0.035]
              to-transparent
            "
          />

          {/* Fake image shapes */}

          <div
            className="
              absolute
              right-[-10%]
              top-[12%]
              h-[70%]
              w-[55%]
              rounded-full
              bg-[#162033]/60
              blur-3xl
            "
          />
        </div>

        {/* Dark overlay */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-[#080D18]/30
            via-[#080D18]/50
            to-[#080D18]
          "
        />

        {/* Skeleton content */}

        <div
          className="
            relative
            z-10
            mx-auto
            flex
            min-h-[calc(100svh-88px)]
            max-w-7xl
            items-center
            px-5
            py-20
            sm:px-8
            lg:px-12
          "
        >
          <div
            className="
              w-full
              max-w-2xl
              space-y-5
            "
          >
            {/* Badge */}

            <div
              className="
                h-8
                w-32
                animate-pulse
                rounded-full
                border
                border-[#243047]
                bg-[#162033]
              "
            />

            {/* Title */}

            <div className="space-y-3">
              <div
                className="
                  h-10
                  w-[85%]
                  animate-pulse
                  rounded-xl
                  bg-[#162033]
                  sm:h-14
                  lg:h-16
                "
              />

              <div
                className="
                  h-10
                  w-[65%]
                  animate-pulse
                  rounded-xl
                  bg-[#162033]
                  sm:h-14
                  lg:h-16
                "
              />
            </div>

            {/* Description */}

            <div className="max-w-xl space-y-2 pt-2">
              <div
                className="
                  h-4
                  w-full
                  animate-pulse
                  rounded
                  bg-[#162033]
                "
              />

              <div
                className="
                  h-4
                  w-[78%]
                  animate-pulse
                  rounded
                  bg-[#162033]
                "
              />
            </div>

            {/* Buttons */}

            <div className="flex gap-3 pt-3">
              <div
                className="
                  h-12
                  w-36
                  animate-pulse
                  rounded-xl
                  bg-[#1C2940]
                "
              />

              <div
                className="
                  h-12
                  w-28
                  animate-pulse
                  rounded-xl
                  border
                  border-[#243047]
                  bg-[#0F1726]
                "
              />
            </div>
          </div>
        </div>

        {/* Bottom skeleton dots */}

        <div
          className="
            absolute
            bottom-8
            left-1/2
            z-20
            flex
            -translate-x-1/2
            items-center
            gap-2
          "
        >
          <span className="h-1.5 w-8 animate-pulse rounded-full bg-[#7C3AED]/30" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#243047]" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#243047]" />
        </div>
      </section>
    );
  }

  /*
   * =========================
   * No banners
   * =========================
   */

  if (banners.length === 0) {
    return (
      <section
        className="
          relative
          flex
          min-h-[calc(100svh-88px)]
          items-center
          overflow-hidden
          bg-[#080D18]
        "
      >
        <div
          className="
            pointer-events-none
            absolute
            -left-40
            top-0
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#7C3AED]/10
            blur-[120px]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-40
            -right-40
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#22D3EE]/5
            blur-[120px]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-[0.025]
            [background-image:linear-gradient(#94a3b8_1px,transparent_1px),linear-gradient(90deg,#94a3b8_1px,transparent_1px)]
            [background-size:48px_48px]
          "
        />

        <div
          className="
            relative
            z-10
            mx-auto
            flex
            w-full
            max-w-7xl
            justify-center
            px-5
            py-24
            text-center
            sm:px-8
            lg:px-12
          "
        >
          <div className="max-w-3xl">
            <div
              className="
                mx-auto
                mb-6
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-[#243047]
                bg-[#0F1726]/80
                px-4
                py-2
                text-xs
                font-semibold
                text-slate-300
                backdrop-blur-xl
              "
            >
              <Sparkles
                size={14}
                className="text-[#22D3EE]"
              />

              <span>
                دنیای بازی، همین‌جاست
              </span>
            </div>

            <h1
              className="
                text-4xl
                font-extrabold
                leading-[1.15]
                tracking-tight
                text-white
                sm:text-6xl
                lg:text-7xl
              "
            >
              بازی مورد علاقه‌ات
              <br />

              <span
                className="
                  bg-gradient-to-r
                  from-[#A78BFA]
                  via-[#8B5CF6]
                  to-[#22D3EE]
                  bg-clip-text
                  text-transparent
                "
              >
                همین‌جا منتظرته.
              </span>
            </h1>

            <p
              className="
                mx-auto
                mt-6
                max-w-2xl
                text-sm
                leading-7
                text-slate-400
                sm:text-base
                sm:leading-8
              "
            >
              جدیدترین بازی‌ها و اکانت‌های دیجیتال را
              با تجربه‌ای سریع، ساده و مطمئن پیدا کن.
            </p>

            <div className="mt-9">
              <a
                href="#products"
                className="
                  inline-flex
                  h-12
                  items-center
                  gap-2
                  rounded-xl
                  bg-[#7C3AED]
                  px-6
                  text-sm
                  font-bold
                  text-white
                  shadow-[0_10px_35px_rgba(124,58,237,0.25)]
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#8B5CF6]
                  active:scale-[0.98]
                "
              >
                <Gamepad2 size={18} />
                مشاهده بازی‌ها
                <ArrowLeft size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currentBanner =
    banners[currentIndex];

  const previousBanner =
    previousIndex !== null
      ? banners[previousIndex]
      : null;

  /*
   * =========================
   * Cinematic Hero
   * =========================
   */

  return (
    <section
      className="
        relative
        min-h-[calc(100svh-88px)]
        overflow-hidden
        bg-[#080D18]
      "
      onMouseEnter={() => {
        setIsPaused(true);
        stopAutoplay();
      }}
      onMouseLeave={() => {
        setIsPaused(false);
      }}
    >
      {/* =========================
          Previous background
         ========================= */}

      {previousBanner && (
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            z-0
            animate-[hero-out_850ms_ease-in-out_forwards]
          "
        >
          <img
            src={previousBanner.url}
            alt=""
            aria-hidden="true"
            className="
              h-full
              w-full
              object-cover
              object-center
            "
          />
        </div>
      )}

      {/* =========================
          Current background
         ========================= */}

      <div
        key={currentBanner.id}
        className={`
          pointer-events-none
          absolute
          inset-0
          z-[1]
          ${
            isChanging
              ? "animate-[hero-in_850ms_cubic-bezier(0.22,1,0.36,1)_forwards]"
              : ""
          }
        `}
      >
        <img
          src={currentBanner.url}
          alt=""
          aria-hidden="true"
          fetchPriority={
            currentIndex === 0
              ? "high"
              : "auto"
          }
          loading={
            currentIndex === 0
              ? "eager"
              : "lazy"
          }
          className="
            h-full
            w-full
            object-cover
            object-center
          "
        />
      </div>

      {/* =========================
          Cinematic overlays
         ========================= */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-[2]
          bg-[#080D18]/35
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-[2]
          bg-gradient-to-r
          from-[#080D18]/95
          via-[#080D18]/60
          to-[#080D18]/15
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-[2]
          bg-gradient-to-t
          from-[#080D18]
          via-transparent
          to-[#080D18]/35
        "
      />

      {/* Purple cinematic glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-[-10%]
          top-[20%]
          z-[3]
          h-[350px]
          w-[350px]
          rounded-full
          bg-[#7C3AED]/10
          blur-[110px]
        "
      />

      {/* =========================
          Main content
         ========================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-[calc(100svh-88px)]
          max-w-7xl
          items-center
          px-5
          py-24
          sm:px-8
          lg:px-12
        "
      >
        {/*
         * مهم:
         * Article هیچ keyای ندارد.
         *
         * بنابراین وقتی currentBanner عوض می‌شود،
         * Article دوباره mount نمی‌شود و
         * animation دوباره اجرا نمی‌شود.
         */}

        <article
          className={
            isHeroEntered
              ? "animate-[article-in_700ms_cubic-bezier(0.22,1,0.36,1)_forwards]"
              : "opacity-0"
          }
        >
          {/* Badge */}

          <div
            className="
              mb-5
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/10
              bg-[#0F1726]/65
              px-3.5
              py-2
              text-xs
              font-bold
              text-slate-200
              shadow-lg
              backdrop-blur-xl
            "
          >
            <span
              className="
                h-1.5
                w-1.5
                rounded-full
                bg-[#22D3EE]
                shadow-[0_0_10px_rgba(34,211,238,0.8)]
              "
            />

            {currentBanner.badge ||
              "FEATURED GAME"}
          </div>

          {/* Title */}

          <h1
            className="
              max-w-2xl
              text-4xl
              font-extrabold
              leading-[1.1]
              tracking-tight
              text-white
              drop-shadow-2xl
              sm:text-5xl
              lg:text-7xl
            "
          >
            {currentBanner.title ||
              "بازی مورد علاقه‌ات"}
          </h1>

          {/* Description */}

          <p
            className="
              mt-5
              max-w-xl
              text-sm
              font-medium
              leading-7
              text-slate-200/80
              drop-shadow-lg
              sm:text-base
              sm:leading-8
            "
          >
            {currentBanner.description ||
              "جدیدترین بازی‌ها و اکانت‌های دیجیتال را با تجربه‌ای سریع و مطمئن تهیه کن."}
          </p>

          {/* Actions */}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={
                currentBanner.buttonUrl ||
                "#products"
              }
              className="
                group
                inline-flex
                h-12
                items-center
                gap-2.5
                rounded-xl
                bg-[#7C3AED]
                px-6
                text-sm
                font-bold
                text-white
                shadow-[0_10px_35px_rgba(124,58,237,0.3)]
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-[#8B5CF6]
                hover:shadow-[0_14px_40px_rgba(124,58,237,0.4)]
                active:scale-[0.98]
              "
            >
              <Gamepad2 size={18} />

              {currentBanner.buttonText ||
                "مشاهده بازی"}

              <ArrowLeft
                size={16}
                className="
                  transition-transform
                  duration-200
                  group-hover:-translate-x-1
                "
              />
            </a>

            <a
              href="#categories"
              className="
                inline-flex
                h-12
                items-center
                rounded-xl
                border
                border-white/10
                bg-[#0F1726]/60
                px-6
                text-sm
                font-semibold
                text-white
                backdrop-blur-xl
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-white/20
                hover:bg-[#162033]/80
                active:scale-[0.98]
              "
            >
              دسته‌بندی‌ها
            </a>
          </div>
        </article>
      </div>

      {/* =========================
          Navigation
         ========================= */}

      {banners.length > 1 && (
        <>
          <button
            type="button"
            aria-label="بنر قبلی"
            onClick={() => {
              stopAutoplay();
              goPrevious();
              setIsPaused(false);
            }}
            className="
              absolute
              left-4
              top-1/2
              z-20
              hidden
              h-11
              w-11
              -translate-y-1/2
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-[#0F1726]/55
              text-white
              backdrop-blur-xl
              transition-all
              duration-300
              hover:scale-105
              hover:border-[#7C3AED]/50
              hover:bg-[#162033]/80
              active:scale-95
              sm:flex
              lg:left-8
            "
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            aria-label="بنر بعدی"
            onClick={() => {
              stopAutoplay();
              goNext();
              setIsPaused(false);
            }}
            className="
              absolute
              right-4
              top-1/2
              z-20
              hidden
              h-11
              w-11
              -translate-y-1/2
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-[#0F1726]/55
              text-white
              backdrop-blur-xl
              transition-all
              duration-300
              hover:scale-105
              hover:border-[#7C3AED]/50
              hover:bg-[#162033]/80
              active:scale-95
              sm:flex
              lg:right-8
            "
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* =========================
          Bottom indicators
         ========================= */}

      <div
        dir="ltr"
        className="
          absolute
          bottom-7
          left-1/2
          z-20
          flex
          -translate-x-1/2
          items-center
          gap-2
          rounded-full
          border
          border-white/[0.08]
          bg-[#0F1726]/45
          px-3
          py-2
          backdrop-blur-xl
        "
      >
        {banners.map((banner, index) => {
          const active =
            index === currentIndex;

          return (
            <button
              key={banner.id}
              type="button"
              aria-label={`رفتن به اسلاید ${index + 1}`}
              aria-current={
                active ? "true" : undefined
              }
              onClick={() => {
                if (index === currentIndex) {
                  return;
                }

                stopAutoplay();
                goToSlide(index);
                setIsPaused(false);
              }}
              className="
                flex
                h-4
                items-center
                justify-center
                rounded-full
                focus:outline-none
                focus:ring-2
                focus:ring-[#7C3AED]/40
              "
            >
              <span
                className={`
                  block
                  h-1.5
                  rounded-full
                  transition-all
                  duration-500
                  ${
                    active
                      ? "w-8 bg-[#8B5CF6] shadow-[0_0_10px_rgba(139,92,246,0.6)]"
                      : "w-1.5 bg-white/25 hover:bg-white/50"
                  }
                `}
              />
            </button>
          );
        })}
      </div>

      {/* Scroll hint */}

      <div
        className="
          absolute
          bottom-8
          right-8
          z-20
          hidden
          items-center
          gap-2
          text-[10px]
          font-semibold
          uppercase
          tracking-[0.2em]
          text-white/40
          lg:flex
        "
      >
        <span>Scroll to explore</span>

        <span className="h-px w-8 bg-white/20" />
      </div>
    </section>
  );
}
