import { realityChecks } from "@/lib/content/site";

export function RealityCheck() {
  return (
    <section className="reality-check" aria-labelledby="reality-title">
      <div className="reality-inner">
        <div className="reality-intro">
          <p className="eyebrow">先停一下</p>
          <h2 id="reality-title">不是所有想法都该马上开发</h2>
        </div>
        <div className="reality-items">
          {realityChecks.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title}>
                <Icon aria-hidden="true" size={20} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
