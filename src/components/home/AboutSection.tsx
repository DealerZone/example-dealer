import Link from "next/link";
import { DZServer } from "@dealerzone/libs";

export async function AboutSection() {
  const [dealer, location] = await Promise.all([
    DZServer.getDealerInfo(),
    DZServer.getPrimaryLocation(),
  ]);

  const city = location?.city ? ` in ${location.city}` : "";

  return (
    <section className="page-container py-16 text-center">
      <h2 className="text-2xl font-bold tracking-tight">Quality used cars, trucks &amp; SUVs{city}</h2>
      <p className="mx-auto mt-4 max-w-3xl leading-7 muted">
        At {dealer.name}, we make buying your next vehicle simple. Every vehicle is listed with clear pricing, detailed
        photos, and honest condition information, so you can shop with confidence. Whether you visit us{city} or shop
        from out of state, our team is here to help with financing, trade-ins, and delivery.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/inventory" className="btn-primary">Browse inventory</Link>
        <Link href="/makes" className="btn-secondary">Shop by make</Link>
      </div>
    </section>
  );
}
