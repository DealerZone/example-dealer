import type { Metadata } from "next";
import Link from "next/link";
import { DZServer } from "@dealerzone/libs";
import { Pagination, type SearchParams } from "@/components/Pagination";
import { VehicleGrid } from "@/components/vehicle/VehicleGrid";
import { DEFAULT_VEHICLE_SORT } from "@/lib/constants";

export async function generateMetadata(): Promise<Metadata> {
  const dealer = await DZServer.getDealerInfo();

  return {
    title: `Vehicles For Sale | ${dealer.name}`,
    description: `Browse the latest cars, trucks, and SUVs for sale at ${dealer.name}. Filter by make, price, and mileage to find your next vehicle.`,
  };
}

export default async function Inventory({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const { data: vehicles, meta } = await DZServer.getVehicleList({
    ...params,
    order: params.order ?? params.sort ?? DEFAULT_VEHICLE_SORT,
  });

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-sm muted">
        <p>{meta.total.toLocaleString("en-US")} vehicles{meta.filter_text ? ` · ${meta.filter_text}` : ""}</p>
        {meta.filter_text ? <Link href="/inventory" className="link">Clear filters</Link> : null}
      </div>

      <VehicleGrid vehicles={vehicles} emptyHref="/inventory" />
      <Pagination currentPage={meta.current_page} lastPage={meta.last_page} searchParams={params} />
    </>
  );
}
