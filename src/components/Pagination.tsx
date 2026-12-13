import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";

export type SearchParams = Record<string, string | string[] | undefined>;

type PaginationProps = {
  currentPage: number;
  lastPage: number;
  searchParams: SearchParams;
};

const itemClass = "inline-flex min-w-10 items-center justify-center rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:bg-zinc-100";

export function Pagination({ currentPage, lastPage, searchParams }: PaginationProps) {
  if (lastPage <= 1) {
    return null;
  }

  const href = (page: number) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      for (const v of [value].flat()) {
        if (v) params.append(key, v);
      }
    }
    params.set("page", String(page));
    return `?${params}`;
  };

  return (
    <nav className="mt-10 flex items-center justify-between gap-4 border-t border-zinc-200 pt-6" aria-label="Pagination">
      <p className="text-sm muted">Page {currentPage} of {lastPage}</p>

      <div className="flex items-center gap-1">
        {currentPage > 1 ? (
          <Link href={href(currentPage - 1)} className={itemClass} aria-label="Previous page">
            <ChevronLeftIcon className="size-4" aria-hidden="true" />
          </Link>
        ) : null}

        {pageNumbers(currentPage, lastPage).map((page, index) =>
          page === "..." ? (
            <span key={`gap-${index}`} className="px-2 muted">…</span>
          ) : (
            <Link
              key={page}
              href={href(page)}
              aria-current={page === currentPage ? "page" : undefined}
              className={page === currentPage ? `${itemClass} border-brand bg-brand text-brand-contrast hover:bg-brand` : itemClass}
            >
              {page}
            </Link>
          )
        )}

        {currentPage < lastPage ? (
          <Link href={href(currentPage + 1)} className={itemClass} aria-label="Next page">
            <ChevronRightIcon className="size-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </nav>
  );
}

function pageNumbers(currentPage: number, lastPage: number): (number | "...")[] {
  const start = Math.max(2, currentPage - 2);
  const end = Math.min(lastPage - 1, currentPage + 2);
  const pages: (number | "...")[] = [1];

  if (start > 2) pages.push("...");
  for (let page = start; page <= end; page++) pages.push(page);
  if (end < lastPage - 1) pages.push("...");
  pages.push(lastPage);

  return pages;
}
