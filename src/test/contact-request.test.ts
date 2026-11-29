import { describe, expect, it } from "vitest";

import { buildRequestMessage, validateRequest, whatsappUrl } from "@/lib/site";

describe("Pedido de orçamento pelo WhatsApp", () => {
  it("abre a conversa no número oficial com a mensagem inicial", () => {
    expect(whatsappUrl()).toBe(
      "https://wa.me/5547984797230?text=" +
        encodeURIComponent("Olá, Dirk! Encontrei seu site e gostaria de solicitar um orçamento."),
    );
  });

  it("exige nome, serviço e descrição", () => {
    expect(Object.keys(validateRequest({ name: "", service: "", details: "" })).sort()).toEqual([
      "details",
      "name",
      "service",
    ]);
    expect(
      validateRequest({ name: "Ana", service: "Reparos hidráulicos", details: "Torneira pingando" }),
    ).toEqual({});
  });

  it("leva as informações do visitante na mensagem", () => {
    const message = buildRequestMessage({
      name: " Ana ",
      service: "Instalação de cubas",
      details: "Cuba nova no banheiro",
    });
    expect(message).toContain("Nome: Ana");
    expect(message).toContain("Serviço desejado: Instalação de cubas");
    expect(message).toContain("Descrição: Cuba nova no banheiro");
  });
});
