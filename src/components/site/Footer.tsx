import { LOCATION, NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/site";

import { Logo } from "./Logo";
import { Shell } from "./Shell";

const FOOTER_NAV = [
  NAV_LINKS[0],
  NAV_LINKS[2],
  NAV_LINKS[1],
  NAV_LINKS[3],
  NAV_LINKS[4],
];

const FOOTER_SERVICES = [
  "Instalação de cubas",
  "Torneiras e misturadores",
  "Registros",
  "Reparos hidráulicos",
  "Instalações de coifas e fogões",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-background">
      <Shell
        tone="blue"
        pipe={[
          { x: 70, y: "0px" },
          { x: 70, y: "56px" },
          { x: 95, y: "56px" },
          { x: 95, y: "100%" },
        ]}
      >
        <div className="pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="flex flex-col items-start md:items-center md:text-center">
            <a href="#inicio" aria-label="Voltar ao início">
              <Logo centered className="max-md:flex-row max-md:items-center" />
            </a>
            <p className="mt-6 max-w-xs text-[14px] leading-6 text-muted-foreground">
              Instalações e manutenção hidráulica em Blumenau, SC.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-2 text-[14px] text-primary transition-colors hover:text-coral"
            >
              {PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-14 grid gap-10 border-t border-border pt-12 md:mt-20 md:grid-cols-3 md:gap-0 md:border-t-0 md:pt-0 md:pr-[14%] md:pl-[10%]">
            <nav aria-label="Rodapé" className="md:pr-10">
              <h2 className="footer-heading">Navegação</h2>
              <ul className="mt-5 space-y-2.5">
                {FOOTER_NAV.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:border-l md:border-border md:px-10">
              <h2 className="footer-heading">Serviços</h2>
              <ul className="mt-5 space-y-2.5">
                {FOOTER_SERVICES.map((service) => (
                  <li key={service}>
                    <a href="#servicos" className="footer-link">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:border-l md:border-border md:pl-10">
              <h2 className="footer-heading">Contato</h2>
              <ul className="mt-5 space-y-2.5">
                <li>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={PHONE_HREF} className="footer-link">
                    Telefone {PHONE_DISPLAY}
                  </a>
                </li>
                <li className="text-[14px] leading-7 text-muted-foreground">{LOCATION.replace("Santa Catarina", "SC")}</li>
              </ul>
            </div>
          </div>
        </div>
      </Shell>

      <div className="relative z-[3] bg-primary px-6 py-3.5 text-center text-[11px] tracking-[0.06em] text-primary-foreground">
        © 2026 Dirk Charles Encanador. Todos os direitos reservados.
      </div>
    </footer>
  );
}
