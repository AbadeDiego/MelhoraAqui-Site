import { WHATSAPP_URL } from "@/lib/links";

const benefits = [
  { t: "Inteligência de Mercado", d: "Descubra necessidades reais antes da concorrência." },
  { t: "Predição de Tendências", d: "Identifique padrões emergentes antes que se tornem óbvios." },
  { t: "Radar de Oportunidades", d: "Mapeie melhorias com potencial de impacto." },
  { t: "Inovação Contínua", d: "Receba insights constantemente." },
  { t: "Dados Reais", d: "Baseados em experiências reais de consumidores." },
  { t: "Vantagem Competitiva", d: "Antecipe movimentos do mercado." },
];

const storySteps = [
  "Uma única sugestão pode parecer apenas uma opinião.",
  "Milhares delas revelam padrões.",
  "Padrões revelam tendências.",
  "Tendências revelam oportunidades.",
  "Oportunidades criam líderes de mercado.",
];

const naoSomos = ["SAC", "Site de reclamações", "Pesquisa tradicional", "Programa de cashback"];
const somos = [
  "Inteligência coletiva",
  "Inteligência artificial",
  "Inovação orientada por dados",
  "Tendências emergentes",
  "Inteligência competitiva",
  "Construção colaborativa de produtos melhores",
];

export function EnterpriseJourney() {
  return (
    <section id="empresa" className="relative px-6 py-24 md:py-36">
      <div className="absolute inset-0 bg-hero-glow opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            Para empresas
          </div>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tightest md:text-6xl">
            <span className="text-gradient">Descubra hoje o que seu</span>
            <br />
            <span className="text-gradient-accent">mercado vai desejar amanhã.</span>
          </h2>
          <p className="mt-5 text-pretty text-muted-foreground md:text-lg">
            O MelhoraAqui transforma milhares de percepções espontâneas em inteligência
            acionável para equipes de produto, inovação, marketing e estratégia.
          </p>
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <div key={b.t} className="reveal group relative overflow-hidden rounded-2xl glass p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant">
              <div className="absolute right-0 top-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full bg-[var(--color-accent)]/10 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</div>
                <h4 className="mt-3 text-lg font-semibold tracking-tight">{b.t}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.d}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Storytelling */}
        <div className="mt-32 text-center">
          <h3 className="reveal text-balance text-3xl font-semibold tracking-tightest md:text-5xl">
            <span className="text-gradient">Cada sugestão é um sinal.</span>
          </h3>
          <div className="mx-auto mt-12 max-w-2xl space-y-5">
            {storySteps.map((s, i) => (
              <p
                key={i}
                className="reveal text-lg text-muted-foreground md:text-2xl"
                style={{ opacity: 1 - i * 0.05 }}
              >
                {s}
              </p>
            ))}
          </div>
        </div>

        {/* Diferencial */}
        <div className="mt-32">
          <h3 className="reveal text-balance text-center text-3xl font-semibold tracking-tightest md:text-5xl">
            <span className="text-gradient">Não coletamos opiniões.</span>
            <br />
            <span className="text-gradient-accent">Capturamos sinais do futuro.</span>
          </h3>

          <div className="reveal mt-14 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl glass p-8 md:p-10">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Não somos</div>
              <ul className="mt-6 space-y-3">
                {naoSomos.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-muted-foreground">
                    <span className="text-base text-destructive">✕</span>
                    <span className="line-through decoration-border">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-3xl glass p-8 md:p-10">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--color-accent)]/20 blur-3xl" />
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">Somos</div>
                <ul className="mt-6 space-y-3">
                  {somos.map((x) => (
                    <li key={x} className="flex items-center gap-3">
                      <span className="text-base text-[var(--color-accent)]">✓</span>
                      <span className="font-medium">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="reveal mt-12 text-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-[var(--color-accent-hover)] hover:shadow-glow"
            >
              Falar com nosso time
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
