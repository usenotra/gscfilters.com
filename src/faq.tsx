import { faq } from "@/content/faq";

export function FaqList() {
  return (
    <>
      {faq.map((item) => (
        <details className="border-b border-line px-1 py-4 first-of-type:border-t" key={item.question}>
          <summary className="cursor-pointer font-semibold marker:text-brand">{item.question}</summary>
          <p className="mt-[.55rem] text-soft">{item.answer}</p>
        </details>
      ))}
    </>
  );
}

export function faqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const json = JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">\n${json}\n</script>`;
}
