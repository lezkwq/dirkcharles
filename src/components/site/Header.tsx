import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { NAV_LINKS, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Logo, WhatsAppGlyph } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm transition-shadow duration-300",
        scrolled && "shadow-header",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1240px] items-center justify-between gap-6 px-5 transition-[height] duration-300 md:px-8",
          scrolled ? "h-[58px]" : "h-[64px] lg:h-[76px]",
        )}
      >
        <a href="#inicio" aria-label="Dirk Charles Encanador — início" className="shrink-0">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-foreground/25 px-4 py-2.5 text-[11px] tracking-[0.2em] text-foreground uppercase transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <WhatsAppGlyph className="size-3.5" />
            Orçamento
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 inline-flex size-11 items-center justify-center text-foreground lg:hidden"
        >
          {open ? <X className="size-6" strokeWidth={1.25} /> : <Menu className="size-6" strokeWidth={1.25} />}
        </button>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
      >
        <nav aria-label="Menu" className="mx-auto flex max-w-[1240px] flex-col px-5 pb-6 md:px-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 text-[12px] tracking-[0.24em] text-foreground uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex items-center justify-center gap-2.5 bg-primary px-5 py-4 text-[12px] tracking-[0.2em] text-primary-foreground uppercase"
          >
            <WhatsAppGlyph className="size-4" />
            Orçamento pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
