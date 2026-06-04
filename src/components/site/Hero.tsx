import { WHATSAPP_URL } from "@/lib/links";
import perceptionAsset from "@/assets/hero-perception.png.asset.json";
import suggestionAsset from "@/assets/hero-suggestion.png.asset.json";
import rewardAsset from "@/assets/hero-reward.png.asset.json";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Soft background glows */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-[oklch(0.78_0.12_295/0.18)] blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-0 h-[520px] w-[520px] rounded-full bg-[oklch(0.55_0.24_295/0.10)] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        {/* LEFT — Content */}
        <div className="relative">
          <div className="reveal mb-8 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-whatsapp)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-whatsapp)]" />
            </span>
            Disponível pelo WhatsApp
          </div>

          <h1 className="reveal text-balance text-5xl font-semibold leading-[1.02] tracking-tightest md:text-6xl lg:text-[4.5rem]">
            <span className="text-gradient">Grandes melhorias</span>
            <br />
            <span className="text-foreground">começam com</span>
            <br />
            <span className="text-gradient-accent">pequenas percepções.</span>
          </h1>

          <p className="reveal mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Em segundos, compartilhe suas ideias pelo WhatsApp. Ajude empresas a identificar
            oportunidades, impulsione melhorias reais e seja reconhecido pelas contribuições
            que fazem a diferença.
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
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full glass px-7 py-3.5 text-sm font-medium text-foreground transition hover:bg-card"
            >
              Como Funciona
            </a>
          </div>

          {/* Trust microcopy */}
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

        {/* RIGHT — Visual composition */}
        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="reveal relative mx-auto h-[640px] w-full max-w-[560px] md:h-[720px]">
      {/* Ambient gradient halo */}
      <div className="absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,oklch(0.78_0.12_295/0.25),transparent_60%)]" />

      {/* IMAGE — Contribuição (top-right, back) */}
      <div
        className="absolute right-0 top-0 w-[42%] animate-float"
        style={{ animationDelay: "0.4s" }}
      >
        <div className="relative overflow-hidden rounded-[22px] border border-border bg-card shadow-card ring-1 ring-black/[0.02] rotate-[3deg]">
          <img
            src={suggestionAsset.url}
            alt="Consumidora enviando sugestão pelo WhatsApp"
            className="aspect-[9/16] w-full object-cover"
            loading="eager"
          />
          <div className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-medium text-foreground backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-whatsapp)]" />
            02 · Contribuição
          </div>
        </div>

        {/* Card — Sugestão enviada */}
        <div
          className="absolute -right-4 top-16 w-[210px] rounded-2xl border border-border bg-white/90 p-3 shadow-card backdrop-blur-xl animate-float"
          style={{ animationDelay: "0.8s" }}
        >
          <div className="mb-1 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--color-accent-soft)] text-sm">✨</div>
            <div className="text-[11px] font-semibold text-foreground">Sugestão enviada</div>
          </div>
          <p className="text-[10px] leading-snug text-muted-foreground">
            Contribuição recebida pelo WhatsApp.
          </p>
        </div>
      </div>

      {/* IMAGE — Impacto (bottom-left, back) */}
      <div
        className="absolute left-0 bottom-0 w-[42%] animate-float"
        style={{ animationDelay: "1.2s" }}
      >
        <div className="relative overflow-hidden rounded-[22px] border border-border bg-card shadow-card ring-1 ring-black/[0.02] -rotate-[3deg]">
          <img
            src={rewardAsset.url}
            alt="Consumidora recebendo reconhecimento pela contribuição"
            className="aspect-[9/16] w-full object-cover"
            loading="eager"
          />
          <div className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-medium text-foreground backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            03 · Impacto
          </div>
        </div>

        {/* Card — Impacto gerado */}
        <div
          className="absolute -left-6 -bottom-2 w-[230px] rounded-2xl border border-border bg-white/90 p-3 shadow-glow backdrop-blur-xl animate-float"
          style={{ animationDelay: "1.6s" }}
        >
          <div className="mb-1 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[oklch(0.78_0.12_295/0.18)] text-sm">🚀</div>
            <div className="text-[11px] font-semibold text-foreground">Impacto gerado</div>
          </div>
          <p className="text-[10px] leading-snug text-muted-foreground">
            Sugestão transformada em oportunidade para empresas.
          </p>
        </div>
      </div>

      {/* IMAGE — Percepção (center, front, dominant) */}
      <div className="absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 animate-float">
        <div className="relative overflow-hidden rounded-[32px] border border-border bg-card shadow-glow ring-1 ring-black/[0.02]">
          <img
            src={perceptionAsset.url}
            alt="Consumidora observando produto no supermercado — momento de percepção"
            className="aspect-[9/16] w-full object-cover"
            loading="eager"
          />
          <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium text-foreground backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            01 · Percepção
          </div>
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/80 px-3 py-2 text-[10px] font-medium text-foreground backdrop-blur-md">
            O momento exato em que uma ideia nasce.
          </div>
        </div>

        {/* Card — Oportunidade identificada */}
        <div
          className="absolute -left-14 top-10 hidden w-[230px] rounded-2xl border border-border bg-white/90 p-3.5 shadow-card backdrop-blur-xl animate-float md:block"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="mb-1.5 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[oklch(0.55_0.24_295/0.12)] text-sm">💡</div>
            <div className="text-[11px] font-semibold text-foreground">Oportunidade identificada</div>
          </div>
          <p className="text-[11px] leading-snug text-muted-foreground">
            "Essa informação poderia estar mais clara na embalagem."
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-primary">
            <span className="h-1 w-1 animate-pulse rounded-full bg-primary" />
            Capturada em segundos
          </div>
        </div>

        {/* Card — Insight gerado */}
        <div
          className="absolute -right-12 bottom-12 hidden w-[220px] rounded-2xl border border-border bg-white/90 p-3 shadow-card backdrop-blur-xl animate-float md:block"
          style={{ animationDelay: "1.0s" }}
        >
          <div className="mb-1 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[oklch(0.78_0.12_295/0.18)] text-sm">📊</div>
            <div className="text-[11px] font-semibold text-foreground">Insight gerado</div>
          </div>
          <p className="text-[10px] leading-snug text-muted-foreground">
            Padrão identificado entre consumidores.
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-primary to-[var(--color-accent-soft)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
