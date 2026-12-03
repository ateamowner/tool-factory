import type { FaqItem } from "@/lib/faq-schema";

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section
      id="faq"
      data-section="faq"
      className="prose-col mt-12"
      aria-labelledby="faq-heading"
    >
      <h2 id="faq-heading" className="t-h2 text-text">
        Frequently asked questions
      </h2>
      <div className="mt-6 space-y-6">
        {faqs.map((faq) => (
          <div key={faq.question} className="border-t border-border pt-5">
            <h3 className="t-h3 text-text">{faq.question}</h3>
            <p className="mt-2 text-base leading-7 text-text-2">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
