import Link from "next/link";
import { Suspense } from "react";
import { DZServer } from "@dealerzone/libs";
import { FilterForm } from "./filter-form";
import { MobileFilters } from "./mobile-filters";

export default async function InventoryLayout({ children }: { children: React.ReactNode }) {
  const [makes, dealer] = await Promise.all([
    DZServer.getMakes(),
    DZServer.getDealerInfo(),
  ]);

  const options = {
    makes,
    locations: dealer.locations,
    titles: dealer.titles,
    categories: dealer.categories,
  };

  return (
    <div className="page-container py-10">
      <h1 className="text-3xl font-bold tracking-tight">Vehicles for sale</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-4">
        <aside aria-label="Filters">
          <Suspense>
            <MobileFilters {...options} />
            <div className="hidden lg:block">
              <FilterForm id="desktop-filters" autoSubmit {...options} />
              <Link href="/inventory" className="btn-secondary mt-6 w-full">Clear filters</Link>
            </div>
          </Suspense>
        </aside>

        <div className="lg:col-span-3">{children}</div>
      </div>
    </div>
  );
}
