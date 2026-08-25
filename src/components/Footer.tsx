import { Logo } from "./Logo";
import { company } from "@/data/company";

export function Footer() {
  return (
    <footer id="contacts" className="border-t border-line bg-bg">
      <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo />
            <p className="mt-5 max-w-[280px] text-[14px] leading-relaxed text-ink-muted">
              Разработка сайтов для бизнеса. Структура, дизайн и запуск — напрямую, без
              посредников.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3">
            <FooterCol title="Связь">
              <FooterLink href={company.telegram.url}>Telegram</FooterLink>
              <FooterLink href={company.whatsapp.url}>WhatsApp</FooterLink>
              <FooterLink href={company.instagram.url}>Instagram</FooterLink>
            </FooterCol>
            <FooterCol title="Проекты">
              <FooterLink href="#portfolio">Работы</FooterLink>
              <FooterLink href={company.portfolioChannel.url}>Портфолио</FooterLink>
            </FooterCol>
            <FooterCol title="Инфо">
              <FooterLink href="#services">Услуги</FooterLink>
              <FooterLink href="#process">Процесс</FooterLink>
            </FooterCol>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 text-[12px] text-ink-faint sm:flex-row sm:items-center">
          <span>© 2026 CEO WEB</span>
          <span className="font-mono-tag">CEO WEB — Сайты для бизнеса</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="font-mono-tag text-[10px] text-ink-faint">{title}</span>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="text-[14px] text-ink-muted transition-colors hover:text-ink"
    >
      {children}
    </a>
  );
}
