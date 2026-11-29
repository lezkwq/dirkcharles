import { ArrowRight, Wrench } from "lucide-react";

import { SERVICES, whatsappUrl } from "@/lib/site";

import { Reveal } from "./Reveal";
import { Shell } from "./Shell";

const AVAILABILITY_MESSAGE =
  "Olá, Dirk! Encontrei seu site e gostaria de consultar sua disponibilidade para um serviço.";

export function Services() {
  return (
    <section id="servicos" className="relative isolate overflow-hidden bg-wood text-graphite-foreground">
      <img
        src="/images/ferramentas-hidraulicas.jpg"
        alt=""
        width={1920}
        height={1280}
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover object-left md:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-[5] bg-wood/55 md:bg-transparent md:bg-linear-to-r md:from-wood/75 md:via-wood/35 md:to-transparent"
      />

      <img
        src="/images/ferramentas-hidraulicas.jpg"
        alt="Chave inglesa, registros e conexões metálicas sobre madeira escura"
        width={1920}
        height={1280}
        loading="lazy"
        className="aspect-[4/3] w-full mask-b-from-70% mask-b-to-100% object-cover object-right md:hidden"
      />

      <Shell
        tone="light"
        pipe={[
          { x: 9, y: "0px" },
          { x: 9, y: "100% - 92px" },
          { x: 58, y: "100% - 92px" },
          { x: 58, y: "100%" },
        ]}
      >
        <span
          aria-hidden="true"
          className="absolute top-[132px] left-[9%] z-[3] hidden size-14 -translate-x-1/2 items-center justify-center rounded-full bg-pipe-solid text-wood md:flex"
        >
          <Wrench className="size-5" strokeWidth={1.5} />
        </span>

        <div className="pt-6 pb-20 md:w-[57%] md:pt-32 md:pb-48 md:pl-[17%] lg:w-[55%]">
          <Reveal>
            <p className="eyebrow text-graphite-foreground/60">Serviços</p>
            <h2 className="mt-5 text-[28px] leading-[1.2] font-light tracking-[-0.01em] md:text-[36px]">
              Soluções para instalações e manutenção hidráulica.
            </h2>
          </Reveal>

          <ol className="mt-10 md:mt-14">
            {SERVICES.map((service, index) => (
              <li key={service.number}>
                <Reveal
                  delay={index * 60}
                  className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-2 border-t border-graphite-foreground/20 py-5"
                >
                  <span className="pt-1.5 text-[11px] tracking-[0.2em] text-coral-soft">
                    {service.number}.
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[19px] leading-snug font-light">{service.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-6 text-graphite-foreground/65">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-8 border-t border-graphite-foreground/20 pt-8">
            <a
              href={whatsappUrl(AVAILABILITY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-[12px] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-coral-soft"
            >
              Consultar disponibilidade pelo WhatsApp
              <ArrowRight
                className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </a>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
