import type { Metadata } from "next";
import Link from "next/link";
import { DZServer } from "@dealerzone/libs";
import { ContentPage } from "@/components/ContentPage";

export async function generateMetadata(): Promise<Metadata> {
  const dealer = await DZServer.getDealerInfo();

  return {
    title: `About Us | ${dealer.name}`,
    description: `Learn about ${dealer.name}, our vehicle inventory, and how we help buyers find the right car.`,
  };
}

export default async function AboutPage() {
  const [dealer, location] = await Promise.all([
    DZServer.getDealerInfo(),
    DZServer.getPrimaryLocation(),
  ]);

  return (
    <ContentPage
      title={`About ${dealer.name}`}
      description="A local dealership focused on quality vehicles, honest pricing, and a straightforward buying experience."
    >
      <h2>Who we are</h2>
      <p>
        {dealer.name} is an independent vehicle dealer{location ? ` located in ${location.city}` : ""}. We started with a
        simple goal: make buying a car easy, honest, and enjoyable.
      </p>
      <p>
        Our team works with every customer one-on-one, whether you are buying your first car, upgrading your family
        vehicle, or shopping from out of state.
      </p>

      <h2>Visit us</h2>
      <p>
        {location ? <>{location.one_line}<br /></> : null}
        <a href={`tel:${dealer.sales_phone_numeric}`}>{dealer.sales_phone}</a>
        <br />
        <a href={`mailto:${dealer.sales_email}`}>{dealer.sales_email}</a>
      </p>

      <p className="not-prose mt-10 flex flex-wrap gap-3">
        <Link href="/inventory" className="btn-primary">Browse inventory</Link>
        <Link href="/contact" className="btn-secondary">Contact us</Link>
      </p>
    </ContentPage>
  );
}
