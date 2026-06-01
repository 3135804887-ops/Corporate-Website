import { SectionHeading } from "@/components/site/section-heading";
import { suitableClients } from "@/lib/content/site";

export function SuitableClients() {
  return (
    <section className="section muted" id="clients" aria-labelledby="clients-title">
      <SectionHeading
        id="clients-title"
        eyebrow="适合客户"
        title="如果你在担心项目会失控，这里会更重视边界"
        description="这个网站面向真实经营者，不要求你一开始就懂技术。重点是把业务讲清楚，把第一阶段做稳。"
      />
      <div className="client-list">
        {suitableClients.map((client) => {
          const Icon = client.icon;
          return (
            <article key={client.title}>
              <Icon aria-hidden="true" size={22} />
              <div>
                <h3>{client.title}</h3>
                <p>{client.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
