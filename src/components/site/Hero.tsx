import { WHATSAPP_URL } from "@/lib/links";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-32 md:pt-48 md:pb-44">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="reveal mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-whatsapp)]" />
          Disponível agora pelo WhatsApp
        </div>

        <h1 className="reveal text-balance text-5xl font-semibold leading-[1.05] tracking-tightest md:text-7xl lg:text-[5.5rem]">
          <span className="text-gradient">As melhores ideias</span>
          <br />
          <span className="text-muted-foreground">sobre os produtos que você usa</span>
          <br />
          <span className="text-gradient">todos os dias têm valor.</span>
        </h1>

        <p className="reveal mx-auto mt-8 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
          Consumidores ajudam a construir produtos melhores em segundos pelo WhatsApp.
          Empresas transformam essas contribuições em inteligência estratégica para inovar
          antes da concorrência.
        </p>

        <div className="reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-all hover:scale-[1.02] hover:shadow-glow"
          >
            Participar pelo WhatsApp
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#consumidor"
            className="inline-flex items-center justify-center rounded-full glass px-7 py-3.5 text-sm font-medium text-foreground transition hover:bg-white/10"
          >
            Conheça a plataforma
          </a>
        </div>

        <FlowAnimation />
      </div>
    </section>
  );
}

function FlowAnimation() {
  const nodes = [
    { label: "Pessoa", icon: "👤" },
    { label: "Foto", icon: "📷" },
    { label: "Sugestão", icon: "💬" },
    { label: "IA", icon: "✨" },
    { label: "Pontos", icon: "◆" },
    { label: "Insights", icon: "📊" },
    { label: "Empresas", icon: "🏢" },
  ];
  return (
    <div className="reveal relative mt-20 md:mt-28">
      <div className="absolute inset-x-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
      <div className="relative mx-auto grid grid-cols-3 gap-3 sm:grid-cols-4 md:flex md:items-center md:justify-between md:gap-2">
        {nodes.map((n, i) => (
          <div
            key={n.label}
            className="group relative flex flex-col items-center gap-2"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            <div className="glass flex h-14 w-14 items-center justify-center rounded-2xl text-xl shadow-elegant transition-transform group-hover:scale-110 md:h-16 md:w-16 md:text-2xl">
              {n.icon}
            </div>
            <span className="text-[10px] text-muted-foreground md:text-xs">{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
