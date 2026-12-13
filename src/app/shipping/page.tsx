import type { Metadata } from "next";
import Link from "next/link";
import { DZServer } from "@dealerzone/libs";
import { ContentPage } from "@/components/ContentPage";

export async function generateMetadata(): Promise<Metadata> {
  const dealer = await DZServer.getDealerInfo();

  return {
    title: `Vehicle Shipping | ${dealer.name}`,
    description: `How vehicle shipping works when you buy from ${dealer.name}: transport options, typical timelines, what affects the cost, and how to get a quote.`,
  };
}

export default function ShippingPage() {
  return (
    <ContentPage title="Vehicle shipping" description="Wherever you are, we can help get your vehicle to you.">
      <h2>Shipping options</h2>
      <ul>
        <li><strong>Open transport.</strong> The most common and affordable option, on a multi-car carrier.</li>
        <li><strong>Enclosed transport.</strong> A covered trailer that protects your vehicle from weather and road debris.</li>
        <li><strong>Pickup.</strong> You or your own carrier can collect the vehicle from our lot once the sale is complete.</li>
      </ul>

      <h2>How it works</h2>
      <ol>
        <li>Choose your vehicle and complete the purchase or place a deposit.</li>
        <li>Tell us where the vehicle is going and how you would like it shipped.</li>
        <li>We get a quote from a trusted, insured carrier and confirm it with you.</li>
        <li>The carrier picks up the vehicle and gives you an estimated delivery window.</li>
        <li>Inspect the vehicle at delivery and note anything on the bill of lading before signing.</li>
      </ol>

      <h2>What affects the cost</h2>
      <ul>
        <li>Distance between our lot and the delivery address</li>
        <li>Open or enclosed transport</li>
        <li>Vehicle size and weight</li>
        <li>Time of year and carrier availability on your route</li>
      </ul>

      <h2>How long does it take?</h2>
      <p>
        Most shipments are picked up within a few days of booking and delivered within one to two weeks, depending on
        distance and route.
      </p>

      <p>
        <Link href="/contact">Contact us</Link> with the vehicle you are interested in and where it needs to go, and we
        will get back to you with a quote.
      </p>
    </ContentPage>
  );
}
