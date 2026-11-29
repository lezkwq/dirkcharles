import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Differentials } from "@/components/site/Differentials";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Reviews } from "@/components/site/Reviews";
import { Services } from "@/components/site/Services";

const TITLE = "Dirk Charles Encanador | Instalações e Reparos Hidráulicos em Blumenau";
const DESCRIPTION =
  "Serviços de encanamento residencial em Blumenau. Instalação de cubas, torneiras, misturadores, registros e reparos hidráulicos. Solicite um orçamento pelo WhatsApp.";

// No og:image here: the hero is a relative path, so hosting supplies the share preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Plumber",
          name: "Dirk Charles Encanador",
          description: DESCRIPTION,
          telephone: "+55 47 98479-7230",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Blumenau",
            addressRegion: "SC",
            addressCountry: "BR",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Differentials />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
