import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { PathChoice } from "@/components/site/PathChoice";
import { ConsumerJourney } from "@/components/site/ConsumerJourney";
import { EnterpriseJourney } from "@/components/site/EnterpriseJourney";
import { Vision, FinalCTA, Footer } from "@/components/site/Vision";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MelhoraAqui — Inteligência coletiva para produtos melhores" },
      {
        name: "description",
        content:
          "Consumidores compartilham ideias pelo WhatsApp. Empresas recebem inteligência de mercado, sinais e tendências em tempo real.",
      },
      { property: "og:title", content: "MelhoraAqui — Inteligência coletiva para produtos melhores" },
      {
        property: "og:description",
        content:
          "Transforme sugestões espontâneas em inteligência estratégica. Comece pelo WhatsApp em segundos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Nav />
      <Hero />
      <PathChoice />
      <ConsumerJourney />
      <EnterpriseJourney />
      <Vision />
      <FinalCTA />
      <Footer />
    </main>
  );
}
