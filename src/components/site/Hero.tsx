import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { WHATSAPP_URL } from "@/lib/links";
import perceptionAsset from "@/assets/hero-perception.png.asset.json";
import suggestionAsset from "@/assets/hero-suggestion.png.asset.json";
import rewardAsset from "@/assets/hero-reward.png.asset.json";

type Slide = {
  step: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  cta: { label: string; href: string };
  accent: string;
};

const SLIDES: Slide[] = [
  {
    step: "01",
    label: "Percepção",
    title: "Uma ideia nasce no dia a dia.",
    description:
      "O momento em que alguém percebe algo que poderia ser melhor — em um produto, uma embalagem ou uma experiência.",
    image: perceptionAsset.url,
    imageAlt: "Consumidora observando produto no supermercado",
    cta: { label: "Compartilhar uma ideia", href: WHATSAPP_URL },
    accent: "💡",
  },
  {
    step: "02",
    label: "Contribuição",
    title: "Em segundos, pelo WhatsApp.",
    description:
      "Sem cadastros, sem formulários. Sua percepção chega direto às empresas que podem transformá-la em melhoria real.",
    image: suggestionAsset.url,
    imageAlt: "Consumidora enviando sugestão pelo WhatsApp",
    cta: { label: "Enviar agora", href: WHATSAPP_URL },
    accent: "✨",
  },
  {
    step: "03",
    label: "Impacto",
    title: "Reconhecimento que importa.",
    description:
      "Contribuições relevantes são reconhecidas e recompensadas. Você ajuda a construir os produtos que usa.",
    image: rewardAsset.url,
    imageAlt: "Consumidora recebendo reconhecimento pela contribuição",
    cta: { label: "Quero participar", href: WHATSAPP_URL },
    accent: "🏆",
  },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-[oklch(0.78_0.12_295/0.18)] blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-0 h-[520px] w-[520px] rounded-full bg-[oklch(0.55_0.24_295/0.10)] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1fr_1fr] lg:gap-20">
        {/* LEFT — Institutional */}
        <div className="relative">
          <div className="reveal mb-8 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-whatsapp)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-whatsapp)]" />
            </span>
            Disponível pelo WhatsApp
          </div>

          <h1 className="reveal text-balance text-5xl font-semibold leading-[1.02] tracking-tightest md:text-6xl lg:text-[4.25rem]">
            <span className="text-gradient">Grandes melhorias</span>
            <br />
            <span className="text-foreground">começam com</span>
            <br />
            <span className="text-gradient-accent">pequenas percepções.</span>
          </h1>

          <p className="reveal mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Compartilhe suas ideias pelo WhatsApp, ajude empresas a identificar oportunidades
            e seja reconhecido por contribuições que geram impacto real.
          </p>

          <div className="reveal mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-glow transition-all hover:bg-[var(--color-accent-hover)] hover:scale-[1.02]"
            >
              Participar Agora
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center rounded-full glass px-7 py-3.5 text-sm font-medium text-foreground transition hover:bg-card"
            >
              Como Funciona
            </a>
          </div>

          <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-primary" />
              Sem cadastro
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-primary" />
              Leva menos de 30 segundos
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-primary" />
              Recompensas reais
            </div>
          </div>
        </div>

        {/* RIGHT — Dynamic carousel */}
        <HeroCarousel />
      </div>
    </section>
  );
}

function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);
    return () => {
      emblaApi.off("select", onSelect);
      clearInterval(interval);
    };
  }, [emblaApi]);


  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <div className="reveal relative mx-auto w-full max-w-[460px]">
      {/* Ambient halo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[110%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,oklch(0.78_0.12_295/0.22),transparent_65%)]" />

      <div className="relative">
        <div className="overflow-hidden rounded-[28px]" ref={emblaRef}>
          <div className="flex">
            {SLIDES.map((slide) => (
              <div key={slide.step} className="min-w-0 shrink-0 grow-0 basis-full px-1">
                <SlideCard slide={slide} />
              </div>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Anterior"
          className="absolute -left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 text-foreground shadow-card backdrop-blur-xl transition hover:bg-card hover:scale-105 md:-left-5"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Próximo"
          className="absolute -right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 text-foreground shadow-card backdrop-blur-xl transition hover:bg-card hover:scale-105 md:-right-5"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Dots & step indicator */}
      <div className="mt-6 flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.step}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Ir para ${s.label}`}
              className={`h-1.5 rounded-full transition-all ${
                i === selected ? "w-8 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>
        <div className="text-[11px] font-medium text-muted-foreground">
          {String(selected + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </div>
      </div>
    </div>
  );
}

function SlideCard({ slide }: { slide: Slide }) {
  return (
    <article className="group relative overflow-hidden rounded-[28px] border border-border bg-card shadow-card ring-1 ring-black/[0.02] transition-all hover:shadow-glow">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={slide.image}
          alt={slide.imageAlt}
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading="eager"
          draggable={false}
        />
        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-foreground backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
          {slide.step} · {slide.label}
        </div>
        <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-base shadow-card backdrop-blur-md">
          {slide.accent}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/15 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          {slide.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {slide.description}
        </p>
        <a
          href={slide.cta.href}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:gap-3"
        >
          {slide.cta.label}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </article>
  );
}
