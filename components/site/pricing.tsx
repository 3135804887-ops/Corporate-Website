import { SectionHeading } from "@/components/site/section-heading";
import { pricing } from "@/lib/content/site";

export function Pricing() {
  return (
    <section className="section muted" id="pricing" aria-labelledby="pricing-title">
      <SectionHeading
        id="pricing-title"
        eyebrow="预算参考"
        title="先给范围，再给价格；先做小版本，也可以"
        description="以下是常见项目的参考区间，不作为固定报价。实际预算会在需求梳理和功能边界确认后确定。"
      />
      <div className="pricing-grid">
        {pricing.map((item) => (
          <article className="pricing-card" key={item.title}>
            <h3>{item.title}</h3>
            <strong>{item.range}</strong>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
      <p className="pricing-note">
        如果预算有限，可以先做最关键的一段流程，例如官网首页、预约表单、后台录入或一个内部数据看板。
      </p>
    </section>
  );
}
