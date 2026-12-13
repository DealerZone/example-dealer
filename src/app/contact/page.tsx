import type { Metadata } from "next";
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { DZServer } from "@dealerzone/libs";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "./contact-form";

export async function generateMetadata(): Promise<Metadata> {
  const dealer = await DZServer.getDealerInfo();

  return {
    title: `Contact Us | ${dealer.name}`,
    description: `Contact ${dealer.name} by phone, email, or message. Find our location and get answers about any vehicle in our inventory.`,
  };
}

export default async function Contact() {
  const [dealer, location] = await Promise.all([
    DZServer.getDealerInfo(),
    DZServer.getPrimaryLocation(),
  ]);

  const contactMethods = [
    { icon: PhoneIcon, label: dealer.sales_phone, href: `tel:${dealer.sales_phone_numeric}` },
    { icon: EnvelopeIcon, label: dealer.sales_email, href: `mailto:${dealer.sales_email}` },
    dealer.whatsapp_url ? { icon: WhatsAppIcon, label: "Chat on WhatsApp", href: dealer.whatsapp_url } : null,
    location ? { icon: MapPinIcon, label: location.one_line, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.one_line)}` } : null,
  ].filter((method) => method !== null);

  return (
    <>
      <PageHeader title="Contact us" description="Questions about a vehicle, financing, or shipping? We are happy to help." />

      <div className="page-container grid gap-10 py-12 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2" aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className="mb-6 text-lg font-semibold">Send us a message</h2>
          <ContactForm />
        </section>

        <section aria-labelledby="contact-info-heading">
          <h2 id="contact-info-heading" className="mb-4 text-lg font-semibold">Get in touch</h2>
          <ul className="space-y-3">
            {contactMethods.map(({ icon: Icon, label, href }) => (
              <li key={href}>
                <a href={href} className="flex items-start gap-3 text-sm hover:underline" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener" : undefined}>
                  <Icon className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {location ? (
        <div className="page-container">
          <iframe
            title={`Map of ${dealer.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(`${dealer.name}, ${location.one_line}`)}&output=embed`}
            className="h-96 w-full rounded-xl border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      ) : null}
    </>
  );
}
