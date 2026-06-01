import { SectionHeading } from "@/components/site/section-heading";
import { cases } from "@/lib/content/site";

export function CaseStudies() {
  return (
    <section className="section" id="cases" aria-labelledby="cases-title">
      <SectionHeading
        id="cases-title"
        eyebrow="示例场景"
        title="用模拟案例说明合作方式，不冒充真实客户"
        description="下面内容只用于解释不同项目会如何拆解需求和交付，不代表已经完成的真实客户案例。"
      />
      <div className="case-grid">
        {cases.map((item) => (
          <article className="case-card" key={item.title}>
            <span>{item.label}</span>
            <h3>{item.title}</h3>
            <dl>
              <div>
                <dt>问题</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt>做法</dt>
                <dd>{item.approach}</dd>
              </div>
              <div>
                <dt>交付</dt>
                <dd>{item.output}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
