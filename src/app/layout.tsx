import type { Metadata } from "next";
import { Geist } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { DZServer } from "@dealerzone/libs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "@/assets/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const [dealer, location] = await Promise.all([
    DZServer.getDealerInfo(),
    DZServer.getPrimaryLocation(),
  ]);
  const city = location?.city ? ` in ${location.city}` : '';

  return {
    title: dealer.name,
    description: `Quality used cars, trucks, and SUVs for sale${city} from ${dealer.name}. Browse our inventory online, get financing help, and schedule a visit.`,
    metadataBase: new URL(`https://${dealer.domain}`),
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <NextTopLoader height={3} showSpinner={false} color="var(--color-brand)" />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
