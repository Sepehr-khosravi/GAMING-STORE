import SearchFilters from "@/components/search/SearchFilters";
import SearchResults from "@/components/search/SearchResults";

import { getCategories } from "@/app/lib/categories/category.service";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
    sort?: string;
    categoryId?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
};

type Category = {
  id: number;
  name: string;
};

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const params = await searchParams;

  const query =
    typeof params.q === "string" ? params.q.trim() : "";

  const sort =
    typeof params.sort === "string" ? params.sort : "newest";

  const categoryId =
    typeof params.categoryId === "string" ? params.categoryId : "";

  const minPrice =
    typeof params.minPrice === "string" ? params.minPrice : "";

  const maxPrice =
    typeof params.maxPrice === "string" ? params.maxPrice : "";

  let categories: Category[] = [];

  try {
    const result = await getCategories();

    categories = result.categories.map((category: Category) => ({
      id: category.id,
      name: category.name,
    }));
  } catch (error) {
    console.error("Failed to fetch categories:", error);
  }

  return (
    <main className="relative min-h-screen bg-[#080D18]">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -top-32
          right-0
          h-72
          w-72
          rounded-full
          bg-[#7C3AED]/[0.05]
          blur-[110px]
        "
      />

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          top-40
          left-0
          h-72
          w-72
          rounded-full
          bg-[#22D3EE]/[0.03]
          blur-[120px]
        "
      />

      <section
        className="
          relative
          mx-auto
          max-w-7xl
          px-5
          pb-20
          pt-12
          sm:px-6
          lg:px-8
        "
      >
        <div className="mb-10">
          <div className="flex items-center gap-2">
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
              Search
            </span>
          </div>

          <h1
            className="
              mt-3
              text-3xl
              font-extrabold
              tracking-tight
              text-[#F8FAFC]
              sm:text-4xl
            "
          >
            نتایج جستجو
          </h1>

          {query && (
            <p className="mt-3 text-xs text-slate-400 sm:text-sm">
              نتایج جستجو برای
              <span className="mr-1 font-bold text-[#22D3EE]">
                «{query}»
              </span>
            </p>
          )}
        </div>

        <div className="mb-8">
          <SearchFilters categories={categories} />
        </div>

        {query ? (
          <SearchResults
            query={query}
            sort={sort}
            categoryId={categoryId}
            minPrice={minPrice}
            maxPrice={maxPrice}
          />
        ) : (
          <div
            className="
              rounded-2xl
              border
              border-[#243047]
              bg-[#0F1726]
              px-6
              py-20
              text-center
            "
          >
            <div
              className="
                mx-auto
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                border
                border-[#7C3AED]/30
                bg-[#7C3AED]/10
                text-[#7C3AED]
              "
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>

            <p className="mt-5 text-sm font-extrabold tracking-tight text-[#F8FAFC]">
              چی می‌خوای پیدا کنی؟
            </p>

            <p className="mx-auto mt-2 max-w-sm text-[11px] leading-6 text-slate-400">
              برای شروع، نام بازی، اکانت یا محصول دیجیتال موردنظرت
              رو در نوار جستجو وارد کن.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}