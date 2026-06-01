import { SectionHeading } from "@/components/site/section-heading";
import { faq } from "@/lib/content/site";

export function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <SectionHeading
        id="faq-title"
        eyebrow="常见问题"
        title="把容易误会的事提前说清楚"
        description="开发前越清楚，上线后越稳定。这里先回答几个经常影响决策的问题。"
      />
      <div className="faq-list">
        {faq.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
