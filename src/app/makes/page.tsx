import type { Metadata } from "next";
import Link from "next/link";
import { DZServer } from "@dealerzone/libs";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Shop by Make",
  description: "Browse our vehicle inventory by manufacturer.",
};

export default async function MakesPage() {
  const makes = await DZServer.getMakes();

  return (
    <>
      <PageHeader title="Shop by make" description="Select a manufacturer to browse available vehicles." />

      <div className="page-container py-12">
        {makes.length === 0 ? (
          <p className="text-center muted">No vehicles currently in stock.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {makes.map((make) => (
              <li key={make.slug}>
                <Link href={`/inventory?make=${make.slug}`} className="card block p-4 text-center hover:border-brand">
                  <span className="block font-semibold">{make.name}</span>
                  <span className="mt-1 block text-xs muted">
                    {make.stock} {make.stock === 1 ? "vehicle" : "vehicles"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
