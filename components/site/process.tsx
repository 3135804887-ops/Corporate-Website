import { SectionHeading } from "@/components/site/section-heading";
import { process } from "@/lib/content/site";

export function Process() {
  return (
    <section className="section process-section" id="process" aria-labelledby="process-title">
      <SectionHeading
        id="process-title"
        eyebrow="合作流程"
        title="从一次沟通，到一个能上线维护的版本"
        description="流程的目的不是增加手续，而是让每一步都能被确认、被验收、被继续维护。"
      />
      <ol className="process-list">
        {process.map((step, index) => (
          <li key={step.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <small>{step.artifact}</small>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
