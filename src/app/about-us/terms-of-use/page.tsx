import type { Metadata } from "next";
import Link from "next/link";
import { DZServer } from "@dealerzone/libs";
import { ContentPage } from "@/components/ContentPage";

export async function generateMetadata(): Promise<Metadata> {
  const dealer = await DZServer.getDealerInfo();

  return {
    title: `Terms of Use | ${dealer.name}`,
    description: `Terms of use for the ${dealer.name} website.`,
  };
}

const LAST_UPDATED = "December 13, 2026";

export default async function TermsOfUse() {
  const [dealer, location] = await Promise.all([
    DZServer.getDealerInfo(),
    DZServer.getPrimaryLocation(),
  ]);

  const name = dealer.name;
  const governingState = location?.state ?? "the state in which we are located";

  return (
    <ContentPage title="Terms of Use" description={`Last updated ${LAST_UPDATED}`}>

      <p>
        These Terms of Use govern your use of the {name} website (the &quot;Site&quot;). By using the Site, you agree to
        these terms. If you do not agree, please do not use the Site.
      </p>

      <h2>1. Vehicle Listings and Pricing</h2>
      <p>
        We work to keep vehicle information, photos, pricing, and availability on the Site accurate and up to date.
        However, listings may contain errors, and vehicles may be sold or changed before the Site is updated. All
        vehicles are subject to prior sale.
      </p>
      <p>
        Prices shown do not include taxes, title, registration, or other government fees unless stated otherwise.
        Please contact us to confirm the price, condition, equipment, and availability of any vehicle before making a
        purchase decision.
      </p>

      <h2>2. No Offer or Contract</h2>
      <p>
        Information on the Site is not an offer to sell and does not create a contract. A vehicle purchase is only
        final when both you and {name} sign a written purchase agreement. The terms of that agreement will control
        over anything on the Site.
      </p>

      <h2>3. Deposits</h2>
      <p>
        A deposit may be required to hold a vehicle. The amount, how it is applied, and whether it is refundable will
        be explained to you in writing before you pay.
      </p>

      <h2>4. Vehicle Condition and Warranties</h2>
      <p>
        Unless a written warranty is provided with your purchase, vehicles are sold as described in your purchase
        agreement. We encourage you to inspect any vehicle, review its history report, and have it checked by a
        mechanic of your choice before you buy.
      </p>

      <h2>5. Forms and Communications</h2>
      <p>
        When you submit a contact form or vehicle inquiry, you agree that we may contact you by phone, email, or text
        message about your request. You agree to provide accurate information. How we handle your information is
        described in our <Link href="/about-us/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>6. Acceptable Use</h2>
      <p>When using the Site, you agree not to:</p>
      <ul>
        <li>use the Site for any unlawful purpose or submit false or misleading information;</li>
        <li>use robots, scrapers, or other automated means to access or copy the Site without our permission;</li>
        <li>interfere with the security or operation of the Site; or</li>
        <li>copy, reproduce, or redistribute content from the Site without our written permission.</li>
      </ul>

      <h2>7. Intellectual Property</h2>
      <p>
        The content on the Site, including text, photos, graphics, and logos, belongs to {name} or its licensors and is
        protected by copyright and trademark laws. Vehicle manufacturer names and logos belong to their respective
        owners.
      </p>

      <h2>8. Third-Party Links</h2>
      <p>
        The Site may link to third-party websites such as vehicle history providers, lenders, or shipping companies.
        We are not responsible for the content, policies, or services of those websites.
      </p>

      <h2>9. Disclaimer</h2>
      <p>
        The Site is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, express or
        implied. We do not guarantee that the Site will be uninterrupted, secure, or error free.
      </p>

      <h2>10. Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, {name} will not be liable for any indirect, incidental, special, or
        consequential damages arising from your use of the Site. Nothing in these terms limits any rights you have
        under applicable consumer protection laws.
      </p>

      <h2>11. Governing Law</h2>
      <p>
        These terms are governed by the laws of {governingState}, without regard to its conflict of law rules.
      </p>

      <h2>12. Changes to These Terms</h2>
      <p>
        We may update these terms from time to time. Changes take effect when posted on this page, and the date above
        will be updated.
      </p>

      <h2>13. Contact Us</h2>
      <p>If you have questions about these terms, please contact us:</p>
      <p>
        {name}
        {location ? (
          <>
            <br />
            {location.one_line}
          </>
        ) : null}
        <br />
        <a href={`mailto:${dealer.sales_email}`}>{dealer.sales_email}</a>
        <br />
        <a href={`tel:${dealer.sales_phone_numeric}`}>{dealer.sales_phone}</a>
      </p>
    </ContentPage>
  );
}
