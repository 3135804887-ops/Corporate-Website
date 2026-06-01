import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { navItems } from "@/lib/content/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="清序软件服务工作室首页">
        <span className="brand-mark" aria-hidden="true">
          <Image
            src="/images/qingxu-ai-mark-cropped.png"
            alt=""
            width={56}
            height={56}
            priority
          />
        </span>
        <span>
          <strong>清序软件服务工作室</strong>
          <small>从需求梳理到稳定交付</small>
        </span>
      </Link>
      <nav aria-label="主导航">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <ButtonLink href="#contact" variant="secondary">
        准备沟通信息
      </ButtonLink>
    </header>
  );
}
