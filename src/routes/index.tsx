import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/landing/landing-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Camila Duarte | Advocacia de Família e Sucessões" },
      {
        name: "description",
        content:
          "Orientação jurídica em Direito de Família e Sucessões, com atendimento presencial em Curitiba e on-line em todo o Brasil.",
      },
      { property: "og:title", content: "Camila Duarte | Advocacia de Família e Sucessões" },
      {
        property: "og:description",
        content:
          "Orientação jurídica para organizar decisões sobre divórcio, guarda, partilha e inventário.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <LandingPage />;
}
