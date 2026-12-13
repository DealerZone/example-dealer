import Link from "next/link";
import type { DZTypes } from "@dealerzone/libs";
import { VehicleCard } from "./VehicleCard";

type VehicleGridProps = {
  vehicles: DZTypes.Vehicle[];
  emptyHref?: string;
  className?: string;
};

export function VehicleGrid({ vehicles, emptyHref, className = "sm:grid-cols-2 lg:grid-cols-3" }: VehicleGridProps) {
  if (vehicles.length === 0) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-lg font-semibold">No vehicles found</h2>
        <p className="mt-2 text-sm muted">Try adjusting your search or filters.</p>
        {emptyHref ? <Link href={emptyHref} className="btn-primary mt-6">Clear all filters</Link> : null}
      </div>
    );
  }

  return (
    <ul className={`grid grid-cols-1 gap-x-6 gap-y-10 ${className}`}>
      {vehicles.map((vehicle) => (
        <li key={vehicle.slug}>
          <VehicleCard vehicle={vehicle} />
        </li>
      ))}
    </ul>
  );
}
