import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import {
  LOCATION,
  PHONE_DISPLAY,
  SERVICE_OPTIONS,
  buildRequestMessage,
  validateRequest,
  whatsappUrl,
  type RequestErrors,
  type ServiceRequest,
} from "@/lib/site";

import { WhatsAppGlyph } from "./Logo";
import { Reveal } from "./Reveal";
import { Shell } from "./Shell";

const EMPTY: ServiceRequest = { name: "", service: "", details: "" };

export function Contact() {
  const [values, setValues] = useState<ServiceRequest>(EMPTY);
  const [errors, setErrors] = useState<RequestErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const update = (field: keyof ServiceRequest, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateRequest(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSentUrl(null);
      return;
    }
    const url = whatsappUrl(buildRequestMessage(values));
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contato"
      className="relative isolate overflow-hidden bg-concrete text-graphite-foreground"
    >
      <img
        src="/images/textura-concreto.jpg"
        alt=""
        width={1920}
        height={1280}
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-[5] bg-concrete/60 md:bg-concrete/30" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-[5] hidden w-[55%] bg-linear-to-r from-concrete/90 via-concrete/70 to-transparent md:block"
      />

      <Shell
        tone="coral"
        pipe={[
          { x: 90, y: "0px" },
          { x: 90, y: "100% - 88px" },
          { x: 70, y: "100% - 88px" },
          { x: 70, y: "100%" },
        ]}
      >
        <div className="grid gap-14 py-20 md:grid-cols-[5fr_6fr] md:gap-[7%] md:pt-32 md:pb-48 md:pr-[16%] md:pl-[8%]">
          <Reveal>
            <p className="eyebrow text-coral-soft">Contato</p>
            <h2 className="mt-5 text-[28px] leading-[1.2] font-light tracking-[-0.01em] md:text-[36px]">
              Vamos conversar sobre seu serviço?
            </h2>
            <p className="mt-6 text-[15px] leading-[1.9] text-graphite-foreground/70">
              Entre em contato pelo WhatsApp e explique o que você precisa. Dirk Charles poderá
              entender sua necessidade e conversar sobre o orçamento.
            </p>

            <dl className="mt-10 border-t border-graphite-foreground/20">
              <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] border-b border-graphite-foreground/20 py-4">
                <dt className="eyebrow pt-1 text-graphite-foreground/55">WhatsApp</dt>
                <dd>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[17px] font-light transition-colors hover:text-coral-soft"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] border-b border-graphite-foreground/20 py-4">
                <dt className="eyebrow pt-1 text-graphite-foreground/55">Localização</dt>
                <dd className="text-[17px] font-light">{LOCATION}</dd>
              </div>
            </dl>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light mt-10"
            >
              <WhatsAppGlyph className="size-4" />
              Chamar no WhatsApp
            </a>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={onSubmit} noValidate aria-label="Solicitação de orçamento">
              <div className="space-y-5">
                <div>
                  <label htmlFor="contato-nome" className="field-label">
                    Nome
                  </label>
                  <input
                    id="contato-nome"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    value={values.name}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "erro-nome" : undefined}
                    className="field"
                  />
                  {errors.name ? (
                    <p id="erro-nome" className="field-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contato-servico" className="field-label">
                    Serviço desejado
                  </label>
                  <select
                    id="contato-servico"
                    name="service"
                    value={values.service}
                    onChange={(event) => update("service", event.target.value)}
                    aria-invalid={errors.service ? true : undefined}
                    aria-describedby={errors.service ? "erro-servico" : undefined}
                    className="field field-select"
                  >
                    <option value="">Selecione</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <p id="erro-servico" className="field-error">
                      {errors.service}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contato-descricao" className="field-label">
                    Descrição do que precisa
                  </label>
                  <textarea
                    id="contato-descricao"
                    name="details"
                    rows={6}
                    maxLength={800}
                    value={values.details}
                    onChange={(event) => update("details", event.target.value)}
                    aria-invalid={errors.details ? true : undefined}
                    aria-describedby={errors.details ? "erro-descricao" : undefined}
                    className="field resize-y"
                  />
                  {errors.details ? (
                    <p id="erro-descricao" className="field-error">
                      {errors.details}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-9 flex justify-center">
                <button type="submit" className="icon-link group">
                  <span className="icon-link-circle bg-coral text-graphite-foreground group-hover:bg-primary">
                    <Send className="size-5" strokeWidth={1.5} />
                  </span>
                  <span className="eyebrow">Enviar solicitação</span>
                </button>
              </div>

              <p role="status" className="mt-6 min-h-6 text-center text-[14px] text-graphite-foreground/75">
                {sentUrl ? (
                  <>
                    Abrimos o WhatsApp com a sua mensagem.{" "}
                    <a
                      href={sentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-coral-soft"
                    >
                      Abrir novamente
                    </a>
                  </>
                ) : null}
              </p>
            </form>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
