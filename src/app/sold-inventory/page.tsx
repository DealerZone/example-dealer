import type { Metadata } from "next";
import { DZServer } from "@dealerzone/libs";
import { PageHeader } from "@/components/PageHeader";
import { Pagination, type SearchParams } from "@/components/Pagination";
import { VehicleGrid } from "@/components/vehicle/VehicleGrid";

export const metadata: Metadata = {
  title: "Sold Vehicles",
  description: "Vehicles we have recently sold.",
};

export default async function SoldVehicles({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { data: vehicles, meta } = await DZServer.searchSoldVehicles({ ...params });
  const query = typeof params.q === "string" ? params.q : "";

  return (
    <>
      <PageHeader title="Sold vehicles" description="A look at vehicles we have recently sold.">
        <form action="/sold-inventory" method="get" className="flex gap-2">
          <label htmlFor="sold-q" className="sr-only">Search sold vehicles</label>
          <input id="sold-q" name="q" type="search" defaultValue={query} placeholder="Search sold vehicles" className="input" />
          <button type="submit" className="btn-primary">Search</button>
        </form>
      </PageHeader>

      <div className="page-container py-10">
        <VehicleGrid vehicles={vehicles} emptyHref={query ? "/sold-inventory" : undefined} className="sm:grid-cols-2 lg:grid-cols-4" />
        <Pagination currentPage={meta.current_page} lastPage={meta.last_page} searchParams={params} />
      </div>
    </>
  );
}
