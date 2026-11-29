import { whatsappUrl } from "@/lib/site";

import { WhatsAppGlyph } from "./Logo";
import { Shell } from "./Shell";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-background pt-[64px] lg:pt-[76px]"
    >
      <img
        src="/images/hero-encanamento.jpg"
        alt="Bancada de banheiro com cuba, torneira cromada e ferramentas de encanamento"
        width={1920}
        height={1088}
        fetchPriority="high"
        className="block aspect-[5/4] w-full object-cover object-[72%_50%] md:absolute md:inset-0 md:-z-10 md:aspect-auto md:h-full"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-[5] hidden w-[68%] bg-linear-to-r from-background via-background/85 to-transparent md:block"
      />

      <Shell
        tone="grey"
        pipe={[
          { x: 3, y: "0px" },
          { x: 3, y: "100%" },
        ]}
      >
        <div className="flex flex-col justify-center py-14 md:min-h-[720px] md:w-[56%] md:py-28 md:pl-[9%]">
          <p className="eyebrow text-coral">Blumenau · Santa Catarina</p>
          <h1 className="mt-6 text-[32px] leading-[1.14] font-light tracking-[-0.015em] text-foreground sm:text-[40px] lg:text-[52px]">
            Instalações hidráulicas e reparos com cuidado em cada detalhe.
          </h1>
          <p className="mt-6 max-w-md text-[16px] leading-7 text-muted-foreground">
            Serviços de encanamento residencial em Blumenau. Instalações, ajustes e reparos para
            sua casa.
          </p>
          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid"
            >
              <WhatsAppGlyph className="size-4" />
              Solicitar orçamento
            </a>
            <a href="#servicos" className="link-line self-start sm:self-auto">
              Conhecer os serviços
            </a>
          </div>
        </div>
      </Shell>
    </section>
  );
}
