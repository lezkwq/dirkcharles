import { whatsappUrl } from "@/lib/site";

import { WhatsAppGlyph } from "./Logo";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Dirk Charles pelo WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-float ring-4 ring-background/70 transition-transform duration-300 hover:scale-105 md:right-6 md:bottom-6"
    >
      <WhatsAppGlyph className="size-6" />
    </a>
  );
}
