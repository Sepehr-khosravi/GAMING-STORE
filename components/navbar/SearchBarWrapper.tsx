
import { Suspense } from "react";
import SearchBar from "./SearchBar";

type SearchBarProps = {
  mobile?: boolean;
};

export const SearchBarWrapper = ({
  mobile = false,
}: SearchBarProps) => {
  return (
    <Suspense
      fallback={
        mobile ? (
          <div className="h-10 w-10 shrink-0 rounded-xl border border-[#243047] bg-[#162033]" />
        ) : (
          <div className="h-10 w-40 shrink-0 rounded-xl bg-[#162033] 2xl:w-56" />
        )
      }
    >
      <SearchBar mobile={mobile} />
    </Suspense>
  );
};
