import { Reveal } from "./Reveal";
import { Shell } from "./Shell";

const POINTS = [
  "Instalações hidráulicas residenciais.",
  "Reparos e substituições de componentes.",
  "Cuidado com o ambiente durante a execução.",
];

export function Differentials() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-background">
      <Shell
        tone="blue"
        pipe={[
          { x: 57, y: "0px" },
          { x: 57, y: "100% - 76px" },
          { x: 90, y: "100% - 76px" },
          { x: 90, y: "100%" },
        ]}
      >
        <div className="flex flex-col gap-12 py-20 md:flex-row md:items-center md:gap-0 md:pt-32 md:pb-44">
          <Reveal className="md:ml-[8%] md:w-[40%] md:shrink-0">
            <img
              src="/images/instalacao-residencial.jpg"
              alt="Torneira monocomando instalada em bancada clara de cozinha"
              width={1000}
              height={1250}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>

          <Reveal delay={120} className="md:mr-[6%] md:ml-[16%] md:min-w-0 md:flex-1">
            <p className="eyebrow text-primary">Diferenciais</p>
            <h2 className="mt-5 text-[28px] leading-[1.2] font-light tracking-[-0.01em] text-foreground md:text-[36px]">
              Atenção aos detalhes em cada instalação.
            </h2>
            <ul className="mt-10">
              {POINTS.map((point, index) => (
                <li
                  key={point}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-t border-border py-5 last:border-b"
                >
                  <span className="pt-1 text-[11px] tracking-[0.2em] text-coral">
                    0{index + 1}
                  </span>
                  <span className="text-[16px] leading-7 text-foreground/80">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
