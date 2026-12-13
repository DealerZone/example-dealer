import Link from "next/link";
import { PhoneIcon } from "@heroicons/react/24/outline";
import { DZServer } from "@dealerzone/libs";
import { mainNavigation } from "@/lib/navigation";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export default async function Header() {
  const dealer = await DZServer.getDealerInfo();

  return (
    <header className="border-b border-zinc-200">
      <div className="page-container flex h-16 items-center gap-6">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Logo className="size-8 text-brand" />
          <span>{dealer.name}</span>
        </Link>

        <nav className="hidden flex-1 items-center gap-6 md:flex" aria-label="Main">
          {mainNavigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium muted hover:text-zinc-900">
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <a href={`tel:${dealer.sales_phone_numeric}`} className="hidden lg:inline-flex btn-primary">
            <PhoneIcon className="size-4" aria-hidden="true" />
            {dealer.sales_phone}
          </a>
          <a href={`tel:${dealer.sales_phone_numeric}`} className="p-2 muted lg:hidden" aria-label={`Call ${dealer.sales_phone}`}>
            <PhoneIcon className="size-5" aria-hidden="true" />
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
