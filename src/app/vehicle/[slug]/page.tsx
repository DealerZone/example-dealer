import type { Metadata } from "next";
import Link from "next/link";
import { PhoneIcon } from "@heroicons/react/24/outline";
import { DZServer, type DZTypes } from "@dealerzone/libs";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { VehicleGrid } from "@/components/vehicle/VehicleGrid";
import { VehicleStatusBadge } from "@/components/vehicle/VehicleStatusBadge";
import { formatMileage, formatPrice } from "@/lib/format";
import Details from "./details";
import { Gallery } from "./gallery";
import { InquiryDialog } from "./inquiry-dialog";
import { Info } from "./info";
import { VehicleVideo } from "./video";

type Props = PageProps<'/vehicle/[slug]'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [vehicle, dealer] = await Promise.all([
    DZServer.getVehicleOrNotFound(slug),
    DZServer.getDealerInfo(),
  ]);

  return {
    title: vehicle.name,
    description: vehicleDescription(vehicle, dealer.name),
  };
}

export default async function VehiclePage({ params }: Props) {
  const { slug } = await params;
  const vehicle = await DZServer.getVehicleOrNotFound(slug);
  const [related, dealer] = await Promise.all([
    DZServer.getRelated(slug),
    DZServer.getDealerInfo(),
  ]);

  const whatsappUrl = whatsappLink(dealer.whatsapp_url, `Stock Number: ${vehicle.stock_number}`);

  return (
    <div className="page-container py-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm muted">
        <Link href="/inventory" className="hover:underline">← Back to inventory</Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Gallery vehicle={vehicle} />
          <VehicleVideo vehicle={vehicle} />
        </div>

        <div>
          <VehicleStatusBadge vehicle={vehicle} />
          <h1 className="mt-2 text-3xl font-bold tracking-tight">{vehicle.name}</h1>
          <p className="mt-1 text-sm muted">Stock #{vehicle.stock_number}</p>

          {vehicle.is_sold ? null : (
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${dealer.sales_phone_numeric}`} className="btn-primary">
                <PhoneIcon className="size-4" aria-hidden="true" />
                Call {dealer.sales_phone}
              </a>
              {whatsappUrl ? (
                <a href={whatsappUrl} target="_blank" rel="noopener" className="btn-secondary">
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              ) : null}
              <InquiryDialog vehicle={vehicle} />
            </div>
          )}

          <Info vehicle={vehicle} />
          <Details vehicle={vehicle} />

          <p className="mt-6 text-sm muted">
            Buying from out of state? <Link href="/faq" className="link">Read our FAQ</Link>.
          </p>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-20">
          <h2 className="mb-6 text-xl font-bold tracking-tight">Similar vehicles</h2>
          <VehicleGrid vehicles={related.slice(0, 4)} className="sm:grid-cols-2 lg:grid-cols-4" />
        </section>
      ) : null}
    </div>
  );
}

function vehicleDescription(vehicle: DZTypes.Vehicle, dealerName: string): string {
  const details = [formatPrice(vehicle.price), formatMileage(vehicle.mileage)].filter(Boolean).join(", ");
  return `${vehicle.is_sold ? "Sold" : "For sale"}: ${vehicle.name}${details ? ` (${details})` : ""} at ${dealerName}.`;
}

function whatsappLink(base: string | null, text: string): string | null {
  if (!base) {
    return null;
  }

  const url = new URL(base);
  url.searchParams.set("text", text);
  return url.toString();
}
