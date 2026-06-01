import { SectionHeading } from "@/components/site/section-heading";
import { services } from "@/lib/content/site";

export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <SectionHeading
        id="services-title"
        eyebrow="服务范围"
        title="先解决清楚的问题，再逐步扩展系统"
        description="每类服务都会先确认适合场景、交付内容和不包含事项，避免一开始就把项目做大。"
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
              <small>{service.clarify}</small>
            </article>
          );
        })}
      </div>
    </section>
  );
}
