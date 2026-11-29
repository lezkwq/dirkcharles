export const BUSINESS_NAME = "Dirk Charles Encanador";
export const WHATSAPP_NUMBER = "5547984797230";
export const PHONE_DISPLAY = "(47) 98479-7230";
export const PHONE_HREF = "tel:+5547984797230";
export const LOCATION = "Blumenau, Santa Catarina";
export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, Dirk! Encontrei seu site e gostaria de solicitar um orçamento.";
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Dirk+charles+encanador&query_place_id=ChIJTdNiJ54f35QRZlgDR3NlxuY";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#contato", label: "Contato" },
] as const;

export const SERVICES = [
  {
    number: "01",
    title: "Instalação de cubas",
    description: "Fixação e ligação de cubas em bancadas de cozinha e banheiro.",
  },
  {
    number: "02",
    title: "Instalação de torneiras e misturadores",
    description: "Torneiras e misturadores monocomando instalados e ajustados.",
  },
  {
    number: "03",
    title: "Instalação e acabamento de registros",
    description: "Colocação de acabamentos e substituição de registros.",
  },
  {
    number: "04",
    title: "Reparos hidráulicos",
    description: "Reparos em torneiras, registros e outros pontos hidráulicos da casa.",
  },
  {
    number: "05",
    title: "Instalação de coifas e fogões",
    description: "Instalação de coifas e fogões na cozinha.",
  },
  {
    number: "06",
    title: "Manutenção de componentes hidráulicos",
    description: "Ajustes e manutenção de componentes hidráulicos residenciais.",
  },
] as const;

export const SERVICE_OPTIONS: string[] = [...SERVICES.map((s) => s.title), "Outro serviço"];

export type ServiceRequest = { name: string; service: string; details: string };
export type RequestErrors = Partial<Record<keyof ServiceRequest, string>>;

/** Every field is required before the WhatsApp message is opened. */
export function validateRequest(request: ServiceRequest): RequestErrors {
  const errors: RequestErrors = {};
  if (request.name.trim().length < 2) errors.name = "Informe seu nome.";
  if (!request.service.trim()) errors.service = "Escolha o serviço desejado.";
  if (request.details.trim().length < 5) errors.details = "Descreva o que você precisa.";
  return errors;
}

export function buildRequestMessage(request: ServiceRequest): string {
  return [
    DEFAULT_WHATSAPP_MESSAGE,
    "",
    `Nome: ${request.name.trim()}`,
    `Serviço desejado: ${request.service.trim()}`,
    `Descrição: ${request.details.trim()}`,
  ].join("\n");
}
