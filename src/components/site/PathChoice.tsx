export function PathChoice() {
  return (
    <section className="relative px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <h2 className="reveal text-balance text-center text-4xl font-semibold tracking-tightest md:text-6xl">
          <span className="text-gradient">Escolha seu caminho.</span>
        </h2>
        <p className="reveal mx-auto mt-4 max-w-xl text-center text-muted-foreground">
          Duas jornadas. Um único movimento para transformar produtos.
        </p>

        <div className="reveal mt-16 grid gap-5 md:grid-cols-2">
          <PathCard
            emoji="👤"
            tag="Sou Consumidor"
            title="Transforme suas ideias em impacto e recompensas."
            cta="Quero Participar"
            href="#consumidor"
            accent="from-[oklch(0.55_0.24_295_/_0.18)] to-transparent"
          />
          <PathCard
            emoji="🏢"
            tag="Sou Empresa"
            title="Transforme opiniões em vantagem competitiva."
            cta="Quero Conhecer"
            href="#empresa"
            accent="from-[oklch(0.78_0.12_295_/_0.22)] to-transparent"
          />
        </div>
      </div>
    </section>
  );
}

function PathCard({
  emoji, tag, title, cta, href, accent,
}: { emoji: string; tag: string; title: string; cta: string; href: string; accent: string }) {
  return (
    <a
      href={href}
      className="group relative overflow-hidden rounded-3xl glass p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant md:p-12"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-0 transition-opacity duration-700 group-hover:opacity-100`} />
      <div className="relative">
        <div className="text-4xl">{emoji}</div>
        <div className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">{tag}</div>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
        <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
          {cta}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </a>
  );
}
