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

      {/* IMAGE 1 — Suggestion moment (back-left) */}
      <div className="absolute left-0 top-4 w-[64%] animate-float">
        <div className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-card ring-1 ring-black/[0.02]">
          <img
            src={suggestionAsset.url}
            alt="Consumidora enviando sugestão pelo WhatsApp"
            className="aspect-[9/16] w-full object-cover"
            loading="eager"
          />
          {/* Top label */}
          <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium text-foreground backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-whatsapp)]" />
            01 · Percepção
          </div>
        </div>

        {/* Floating Card 1 — Sugestão enviada */}
        <div
          className="absolute -left-6 top-24 w-[230px] rounded-2xl border border-border bg-white/85 p-3.5 shadow-card backdrop-blur-xl animate-float"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="mb-1.5 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[oklch(0.55_0.24_295/0.12)] text-sm">💡</div>
            <div className="text-[11px] font-semibold text-foreground">Sugestão enviada</div>
          </div>
          <p className="text-[11px] leading-snug text-muted-foreground">
            "Uma embalagem mais prática facilitaria o uso."
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-primary">
            <span className="h-1 w-1 animate-pulse rounded-full bg-primary" />
            Analisando contribuição
          </div>
        </div>

        {/* Floating Card 3 — Insight identificado */}
        <div
          className="absolute -bottom-4 -left-10 w-[210px] rounded-2xl border border-border bg-white/90 p-3 shadow-card backdrop-blur-xl animate-float"
          style={{ animationDelay: "1.2s" }}
        >
          <div className="mb-1 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[oklch(0.78_0.12_295/0.18)] text-sm">📈</div>
            <div className="text-[11px] font-semibold text-foreground">Insight identificado</div>
          </div>
          <p className="text-[10px] leading-snug text-muted-foreground">
            Tendência detectada por múltiplos consumidores
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-primary to-[var(--color-accent-soft)]" />
          </div>
        </div>
      </div>

      {/* IMAGE 2 — Reward moment (front-right) */}
      <div
        className="absolute right-0 bottom-0 w-[58%] animate-float"
        style={{ animationDelay: "0.8s" }}
      >
        <div className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-glow ring-1 ring-black/[0.02]">
          <img
            src={rewardAsset.url}
            alt="Consumidora recebendo recompensa pela contribuição"
            className="aspect-[9/16] w-full object-cover"
            loading="eager"
          />
          <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium text-foreground backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            03 · Recompensa
          </div>
        </div>

        {/* Floating Card 2 — Contribuição aprovada */}
        <div
          className="absolute -right-8 -top-6 w-[220px] rounded-2xl border border-border bg-white/90 p-3.5 shadow-card backdrop-blur-xl animate-float"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="mb-1.5 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--color-accent-soft)] text-sm">✨</div>
            <div className="text-[11px] font-semibold text-foreground">Contribuição aprovada</div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-semibold text-gradient-accent">+100</span>
            <span className="text-[11px] text-muted-foreground">pontos</span>
          </div>
        </div>

        {/* Floating Card 4 — Reconhecimento */}
        <div
          className="absolute -right-6 bottom-10 w-[230px] rounded-2xl border border-border bg-white/90 p-3.5 shadow-card backdrop-blur-xl animate-float"
          style={{ animationDelay: "1.6s" }}
        >
          <div className="mb-1.5 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[oklch(0.78_0.12_295/0.18)] text-sm">🏆</div>
            <div className="text-[11px] font-semibold text-foreground">Reconhecimento recebido</div>
          </div>
          <p className="text-[11px] leading-snug text-muted-foreground">
            Sua contribuição gerou impacto real.
          </p>
        </div>
      </div>

      {/* Connecting flow indicator */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-full bg-white/70 px-3 py-1 text-[10px] font-medium text-muted-foreground backdrop-blur-md">
          02 · Sugestão
        </div>
      </div>
    </div>
  );
}
