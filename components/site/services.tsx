import { SectionHeading } from "@/components/site/section-heading";
import { services } from "@/lib/content/site";

export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <SectionHeading
        id="services-title"
        eyebrow="服务范围"
        title="服务不是菜单，先看你的业务卡在哪里"
        description="同样叫官网、小程序或后台，实际范围可能差很多。这里把适合场景、常见交付和默认不包含的部分都写出来。"
      />
      <div className="service-grid">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article className="service-card" key={service.title}>
              <div className="card-icon">
                <Icon aria-hidden="true" size={24} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.fit}</p>
              <div>
                <strong>常见交付</strong>
                <ul>
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <details>
                <summary>开始前要说清</summary>
                <p>{service.clarify}</p>
                <p>{service.boundary}</p>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
