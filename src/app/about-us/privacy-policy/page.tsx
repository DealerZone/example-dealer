import type { Metadata } from "next";
import Link from "next/link";
import { DZServer } from "@dealerzone/libs";
import { ContentPage } from "@/components/ContentPage";

export async function generateMetadata(): Promise<Metadata> {
  const dealer = await DZServer.getDealerInfo();

  return {
    title: `Privacy Policy | ${dealer.name}`,
    description: `How ${dealer.name} collects, uses, and protects your personal information.`,
  };
}

const LAST_UPDATED = "December 13, 2026";

export default async function PrivacyPolicy() {
  const [dealer, location] = await Promise.all([
    DZServer.getDealerInfo(),
    DZServer.getPrimaryLocation(),
  ]);

  const name = dealer.name;

  return (
    <ContentPage title="Privacy Policy" description={`Last updated ${LAST_UPDATED}`}>

      <p>
        This Privacy Policy explains how {name} (&quot;we&quot;, &quot;us&quot;) collects, uses, and protects
        information when you visit our website (the &quot;Site&quot;) or contact us about a vehicle.
      </p>

      <h2>1. Information We Collect</h2>
      <p><strong>Information you give us.</strong> When you send a message or vehicle inquiry, we collect the details you
        enter, such as your name, email address, phone number, the vehicle you are interested in, any offer amount, and
        your message.</p>
      <p><strong>Information collected automatically.</strong> Like most websites, our servers record basic technical
        information when you visit, such as your IP address, browser type, pages viewed, and the date and time of your
        visit. We use this to keep the Site secure and working properly.</p>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>to respond to your questions and vehicle inquiries;</li>
        <li>to help you buy, finance, ship, or register a vehicle you have asked about;</li>
        <li>to keep the Site secure, prevent fraud, and fix problems; and</li>
        <li>to comply with legal and regulatory requirements.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>3. How We Share Information</h2>
      <p>We only share your information when it is needed to provide the service you asked for, including with:</p>
      <ul>
        <li>our dealership management and website provider, which stores your inquiries so our team can respond;</li>
        <li>lenders, shipping companies, or government agencies, when you ask us to arrange financing, delivery, or
          title and registration; and</li>
        <li>law enforcement or other parties when required by law or to protect our legal rights.</li>
      </ul>

      <h2>4. Third-Party Content</h2>
      <p>
        Some pages include content from other services, such as an embedded map on our contact page or vehicle videos.
        Those services may collect information about your visit under their own privacy policies.
      </p>

      <h2>5. Data Security and Retention</h2>
      <p>
        The Site is served over an encrypted (HTTPS) connection, and we limit access to your information to the people
        who need it to help you. No method of transmission or storage is completely secure, but we take reasonable steps
        to protect your information. We keep inquiry information for as long as needed to serve you and meet our legal
        and record-keeping obligations.
      </p>

      <h2>6. Your Choices and Rights</h2>
      <p>
        You can ask us to access, correct, or delete the personal information we hold about you, or to stop contacting
        you, by reaching out using the details below. Depending on where you live, you may have additional privacy rights
        under state law, and we will honor requests as required.
      </p>

      <h2>7. Children&apos;s Privacy</h2>
      <p>
        The Site is not intended for children under 13, and we do not knowingly collect personal information from them.
      </p>

      <h2>8. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes take effect when posted on this page, and the date
        above will be updated. Please also review our <Link href="/about-us/terms-of-use">Terms of Use</Link>.
      </p>

      <h2>9. Contact Us</h2>
      <p>If you have questions about this Privacy Policy or your information, please contact us:</p>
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
