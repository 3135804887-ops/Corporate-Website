import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { hero } from "@/lib/content/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title">{hero.title}</h1>
        <p className="hero-description">{hero.description}</p>
        <div className="hero-actions">
          <ButtonLink href="#contact">
            {hero.primaryCta}
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
          <ButtonLink href="#services" variant="quiet">
            {hero.secondaryCta}
          </ButtonLink>
        </div>
        <ul className="hero-notes" aria-label="服务承诺说明">
          {hero.notes.map((note) => (
            <li key={note}>
              <CheckCircle2 aria-hidden="true" size={18} />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-media" aria-label="需求梳理工作场景">
        <Image
          src="/images/studio-planning.png"
          alt="桌面上摆放着电脑、需求清单和流程草图，呈现软件项目梳理场景"
          width={1280}
          height={900}
          priority
        />
        <div className="hero-panel">
          <span>一次需求梳理会确认</span>
          <strong>目标、流程、范围、预算、维护</strong>
        </div>
      </div>
    </section>
  );
}
