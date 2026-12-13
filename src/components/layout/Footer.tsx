import Link from "next/link";
import { DZServer } from "@dealerzone/libs";

const footerLinks = [
  {
    title: "Inventory",
    links: [
      { name: "All Vehicles", href: "/inventory" },
      { name: "Shop by Make", href: "/makes" },
      { name: "Sold Vehicles", href: "/sold-inventory" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Shipping", href: "/shipping" },
      { name: "FAQ", href: "/faq" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

export default async function Footer() {
  const [dealer, location] = await Promise.all([
    DZServer.getDealerInfo(),
    DZServer.getPrimaryLocation(),
  ]);

  return (
    <footer className="mt-24 border-t border-zinc-200 bg-zinc-50 text-sm">
      <div className="page-container grid grid-cols-2 gap-8 py-12 sm:grid-cols-3">
        <div className="col-span-2 sm:col-span-1">
          <h2 className="font-semibold">{dealer.name}</h2>
          <address className="mt-3 space-y-1 not-italic muted">
            {location ? <p>{location.one_line}</p> : null}
            <p><a href={`tel:${dealer.sales_phone_numeric}`} className="hover:underline">{dealer.sales_phone}</a></p>
            <p><a href={`mailto:${dealer.sales_email}`} className="hover:underline">{dealer.sales_email}</a></p>
          </address>
        </div>

        {footerLinks.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="font-semibold">{group.title}</h2>
            <ul className="mt-3 space-y-1">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="muted hover:text-zinc-900">{link.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="page-container flex flex-col gap-2 border-t border-zinc-200 py-6 text-xs muted sm:flex-row sm:justify-between">
        <div className="flex gap-4">
          <Link href="/about-us/privacy-policy" className="hover:underline">Privacy Policy</Link>
          <Link href="/about-us/terms-of-use" className="hover:underline">Terms of Use</Link>
        </div>
        <p>
          Powered by <a href="https://dealerzone.com" target="_blank" rel="noopener" className="hover:underline">DealerZone</a>
        </p>
      </div>
    </footer>
  );
}
