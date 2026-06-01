import { trustSignals } from "@/lib/content/site";

export function TrustSignals() {
  return (
    <section className="trust-band" aria-label="可信合作方式">
      {trustSignals.map((item) => {
        const Icon = item.icon;
        return (
          <article key={item.title}>
            <Icon aria-hidden="true" size={22} />
            <div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
