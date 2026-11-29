import { ArrowUpRight } from "lucide-react";

import { GOOGLE_REVIEWS_URL } from "@/lib/site";

import { Reveal } from "./Reveal";
import { Shell } from "./Shell";

// The owner chose not to display the Google score; this section only links to the profile.
export function Reviews() {
  return (
    <section id="avaliacoes" className="relative overflow-hidden border-t border-border bg-muted">
      <Shell
        tone="blue"
        pipe={[
          { x: 90, y: "0px" },
          { x: 90, y: "100%" },
        ]}
      >
        <div className="grid gap-10 py-20 md:grid-cols-2 md:items-end md:gap-16 md:py-28 md:pr-[20%] md:pl-[8%]">
          <Reveal>
            <p className="eyebrow text-primary">Avaliações</p>
            <h2 className="mt-5 text-[28px] leading-[1.2] font-light tracking-[-0.01em] text-foreground md:text-[36px]">
              A experiência de quem já contratou.
            </h2>
          </Reveal>
          <Reveal delay={120} className="border-t border-foreground/15 pt-8">
            <p className="text-[15px] leading-[1.9] text-foreground/75">
              As avaliações de clientes estão publicadas no perfil de Dirk Charles no Google.
            </p>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mt-8"
            >
              Ver avaliações no Google
              <ArrowUpRight className="size-4" strokeWidth={1.5} />
            </a>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
