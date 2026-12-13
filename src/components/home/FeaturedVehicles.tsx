import Link from "next/link";
import { DZServer } from "@dealerzone/libs";
import { VehicleGrid } from "@/components/vehicle/VehicleGrid";

export async function FeaturedVehicles() {
  const featured = await DZServer.getFeatured();

  if (featured.length === 0) {
    return null;
  }

  return (
    <section className="page-container py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Featured vehicles</h2>
          <p className="mt-1 muted">Hand-picked from our current inventory.</p>
        </div>
        <Link href="/inventory" className="link hidden text-sm font-semibold sm:block">View all inventory →</Link>
      </div>

      <VehicleGrid vehicles={featured.slice(0, 8)} className="sm:grid-cols-2 lg:grid-cols-4" />
    </section>
  );
}
