import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { contactChecklist } from "@/lib/content/site";

export function ContactCta() {
  return (
    <section className="contact-cta" id="contact" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">下一步</p>
        <h2 id="contact-title">把你的项目想法发来，先判断第一阶段该做什么</h2>
        <p>
          不需要准备完整方案。你可以先描述现在的业务流程、卡住的地方、希望上线的时间和大致预算。
        </p>
        <ButtonLink href="mailto:?subject=%E9%A1%B9%E7%9B%AE%E9%9C%80%E6%B1%82%E6%A2%B3%E7%90%86%E5%92%A8%E8%AF%A2">
          写一封需求邮件
          <ArrowRight aria-hidden="true" size={18} />
        </ButtonLink>
      </div>
      <ul aria-label="沟通前可以准备的信息">
        {contactChecklist.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.text}>
              <Icon aria-hidden="true" size={18} />
              <span>{item.text}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
