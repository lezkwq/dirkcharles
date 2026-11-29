import { Wrench } from "lucide-react";

import { Reveal } from "./Reveal";
import { Shell } from "./Shell";

export function About() {
  return (
    <section id="sobre" className="relative isolate overflow-hidden bg-muted">
      <img
        src="/images/superficie-pecas.jpg"
        alt=""
        width={1920}
        height={1152}
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-[5] bg-background/45 md:bg-background/15" />

      <Shell
        tone="grey"
        pipe={[
          { x: 3, y: "0px" },
          { x: 3, y: "76px" },
          { x: 14, y: "76px" },
          { x: 14, y: "100% - 96px" },
          { x: 9, y: "100% - 96px" },
          { x: 9, y: "100%" },
        ]}
      >
        <div className="py-20 md:py-36 md:pr-[11%] md:pl-[23%]">
          <Reveal>
            <p className="eyebrow text-primary">Sobre</p>
            <h2 className="mt-5 max-w-lg text-[28px] leading-[1.2] font-light tracking-[-0.01em] text-foreground md:text-[36px]">
              Um profissional especializado em soluções hidráulicas.
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-10 grid gap-8 md:mt-14 md:grid-cols-2 md:gap-14">
            <p className="text-[15px] leading-[1.9] text-foreground/75">
              Dirk Charles realiza serviços de instalação e manutenção hidráulica residencial em
              Blumenau, atendendo necessidades do dia a dia relacionadas a torneiras, registros,
              cubas e outros componentes hidráulicos.
            </p>
            <p className="text-[15px] leading-[1.9] text-foreground/75">
              Da instalação de novos acessórios aos reparos hidráulicos, cada serviço deve ser
              executado com atenção aos detalhes e cuidado com o ambiente.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-12 flex md:justify-end">
            <a href="#servicos" className="icon-link group">
              <span className="icon-link-circle bg-graphite text-graphite-foreground group-hover:bg-coral">
                <Wrench className="size-5" strokeWidth={1.5} />
              </span>
              <span className="eyebrow text-foreground/70">Ver serviços</span>
            </a>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
