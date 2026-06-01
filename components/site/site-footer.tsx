import Link from "next/link";
import { footerLinks } from "@/lib/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>清序软件服务工作室</strong>
        <p>适合从第一个官网、第一个小程序、第一个内部系统开始。</p>
      </div>
      <div className="footer-links" aria-label="页脚链接">
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
