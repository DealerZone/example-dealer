import type { Metadata } from "next";
import Link from "next/link";
import { DZServer } from "@dealerzone/libs";
import { ContentPage } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
};

export default async function FaqPage() {
  const [dealer, location] = await Promise.all([
    DZServer.getDealerInfo(),
    DZServer.getPrimaryLocation(),
  ]);

  const contact = `${dealer.sales_email} or ${dealer.sales_phone}`;

  const faqs = [
    {
      question: "Where do your vehicles come from?",
      answer: "Our inventory comes from local trade-ins, lease returns, and other trusted sources. Every vehicle is reviewed by our team before it is listed, and new vehicles are added regularly.",
    },
    {
      question: "Is the vehicle I see online still available?",
      answer: `Our inventory is updated throughout the day, but vehicles can sell quickly. Contact us at ${contact} to confirm availability before visiting.`,
    },
    {
      question: "Can I see the vehicle in person or take a test drive?",
      answer: `Yes. You are welcome to visit us${location ? ` at ${location.one_line}` : ""}. We recommend calling ahead so the vehicle is ready when you arrive.`,
    },
    {
      question: "Can I hold a vehicle or leave a deposit?",
      answer: "Yes. A deposit holds the vehicle for you while you arrange the final payment. Contact our sales team for the deposit amount and accepted payment methods.",
    },
    {
      question: "Do you offer financing?",
      answer: "We can help you explore financing options, and you are also welcome to finance through your own bank or credit union.",
    },
    {
      question: "Do you accept trade-ins?",
      answer: "Yes. Tell us about your current vehicle when you contact us and we will include a trade-in estimate with your purchase.",
    },
    {
      question: "Can I get a vehicle history report?",
      answer: "Yes. Ask us about any vehicle in our inventory and we will share the history report and any condition details we have.",
    },
    {
      question: "Can I buy a vehicle if I live out of state?",
      answer: "Yes. Because title, registration, tax, and inspection rules vary by state, please contact us before you buy so we can gather the information your home state requires.",
    },
    {
      question: "Can I sign the paperwork remotely?",
      answer: "Yes. Once your information is verified, we can send your purchase documents for electronic signature.",
    },
    {
      question: "How do taxes and registration work for out-of-state buyers?",
      answer: "Sales tax and registration fees are usually based on the state where you register the vehicle. Some states have additional emissions or inspection requirements, and processing times vary by state.",
    },
    {
      question: "Do you ship vehicles?",
      answer: `Yes. We can arrange shipping anywhere in the United States. Contact us at ${contact} for a quote.`,
    },
  ];

  return (
    <ContentPage title="Frequently asked questions" description={`Quick answers about buying a vehicle from ${dealer.name}.`}>
      {faqs.map((faq) => (
        <section key={faq.question}>
          <h2>{faq.question}</h2>
          <p>{faq.answer}</p>
        </section>
      ))}

      <p>
        Still have questions? <Link href="/contact">Contact us</Link> or read about <Link href="/shipping">vehicle shipping</Link>.
      </p>
    </ContentPage>
  );
}
